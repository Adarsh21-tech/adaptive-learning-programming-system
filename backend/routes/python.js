const express = require("express");
const { spawn } = require("child_process");

const router = express.Router();

router.post("/run", (req, res) => {
    const { code } = req.body;

    if (typeof code !== "string" || !code.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please provide Python code."
        });
    }

    const docker = spawn("docker", [
        "run",
        "--rm",
        "-i",
        "--network", "none",
        "--memory=128m",
        "--cpus=0.5",
        "--pids-limit=64",
        "--read-only",
        "--tmpfs", "/tmp:rw,noexec,nosuid,size=16m",
        "--cap-drop=ALL",
        "--security-opt=no-new-privileges",
        "--user", "10001:10001",
        "python-runner:local"
    ]);

    let output = "";
    let errorOutput = "";
    let finished = false;

    const timeout = setTimeout(() => {
        if (finished) return;
        finished = true;
        docker.kill("SIGKILL");

        return res.status(408).json({
            success: false,
            message: "Execution timed out. Maximum time is 5 seconds."
        });
    }, 5000);

    function finish(status, data) {
        if (finished) return;

        finished = true;
        clearTimeout(timeout);

        return res.status(status).json(data);
    }

    docker.stdout.on("data", (chunk) => {
        output += chunk.toString();

        if (output.length > 65536) {
            docker.kill("SIGKILL");

            finish(413, {
                success: false,
                message: "Output limit exceeded."
            });
        }
    });

    docker.stderr.on("data", (chunk) => {
        errorOutput += chunk.toString().slice(0, 65536);
    });

    docker.on("error", (error) => {
        finish(500, {
            success: false,
            message: "Docker execution failed.",
            error: error.message
        });
    });

    docker.on("close", (exitCode) => {
        if (finished) return;

        let result;

        try {
            result = JSON.parse(output);
        } catch {
            return finish(500, {
                success: false,
                message: errorOutput || "Invalid response from Python executor."
            });
        }

        if (exitCode !== 0 && result.success !== false) {
            return finish(500, {
                success: false,
                message: errorOutput || "Python execution failed."
            });
        }

        return finish(200, result);
    });

    // Send Python code to the executor as JSON.
    docker.stdin.write(JSON.stringify({ code }));
    docker.stdin.end();
});

module.exports = router;
