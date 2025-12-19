import docker

client = docker.from_env()

def run_code(code_snippet):
    try:
        container = client.containers.run(
            "python:3.9-slim",
            command=["python", "-c", code_snippet],
            detach=True,
            mem_limit="128m",
            network_disabled=True,
            name="safe_sandbox"
        )

        try:
            exit_code = container.wait(timeout=2)
            logs = container.logs().decode("utf-8")
        except Exception:
            container.kill()
            logs = "Error: Time Limit Exceeded"

        container.remove()
        return logs

    except Exception as e:
        return f"System Error: {str(e)}"