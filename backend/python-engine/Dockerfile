
FROM python:3.14-slim

WORKDIR /app

COPY python-engine/executor.py /app/executor.py

RUN useradd --uid 1000 --no-create-home runner

USER runner

CMD ["python", "-I", "/app/executor.py"]
