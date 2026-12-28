FROM python:3.14-slim
WORKDIR /app
RUN pip install --no-cache-dir fastapi==0.170.0 uvicorn==0.58.0
COPY service.py .
USER 10001
HEALTHCHECK --interval=5s --timeout=3s CMD python -c "from urllib.request import urlopen; urlopen('http://127.0.0.1:8000/ready', timeout=2)"
CMD ["python", "-m", "uvicorn", "service:app", "--host", "0.0.0.0", "--port", "8000"]
