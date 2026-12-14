
import sys
import json
import io
import traceback
from contextlib import redirect_stdout, redirect_stderr


def execute_code(code):
    output = io.StringIO()
    errors = io.StringIO()

    try:
        compiled_code = compile(code, "<student-code>", "exec")

        with redirect_stdout(output), redirect_stderr(errors):
            exec(compiled_code, {"__name__": "__main__"})

        return {
            "success": True,
            "output": output.getvalue()
        }

    except Exception as error:
        line_number = getattr(error, "lineno", None)

        if line_number is None:
            frames = traceback.extract_tb(error.__traceback__)

            for frame in reversed(frames):
                if frame.filename == "<student-code>":
                    line_number = frame.lineno
                    break

        return {
            "success": False,
            "output": output.getvalue(),
            "error": str(error),
            "error_type": type(error).__name__,
            "line": line_number
        }


if __name__ == "__main__":
    try:
        request = json.loads(sys.stdin.read())
        code = request.get("code", "")

        if not isinstance(code, str) or not code.strip():
            raise ValueError("Please provide Python code.")

        result = execute_code(code)
        print(json.dumps(result))

    except Exception as error:
        print(json.dumps({
            "success": False,
            "error": str(error),
            "error_type": type(error).__name__
        }))
