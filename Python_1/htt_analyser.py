
from collections import Counter


def analyze_status_codes(status_codes):
    counts = Counter(status_codes)

    total = len(status_codes)

    categories = {
        "Successful (2xx)": 0,
        "Redirection (3xx)": 0,
        "Client Errors (4xx)": 0,
        "Server Errors (5xx)": 0,
        "Other": 0
    }

    for code, count in counts.items():
        if 200 <= code < 300:
            categories["Successful (2xx)"] += count
        elif 300 <= code < 400:
            categories["Redirection (3xx)"] += count
        elif 400 <= code < 500:
            categories["Client Errors (4xx)"] += count
        elif 500 <= code < 600:
            categories["Server Errors (5xx)"] += count
        else:
            categories["Other"] += count

    print("\nHTTP STATUS REPORT")
    print("-" * 35)

    for category, count in categories.items():
        percentage = (count / total * 100) if total else 0
        print(f"{category}: {count} ({percentage:.1f}%)")

    print("\nIndividual Status Codes:")
    for code, count in sorted(counts.items()):
        print(f"HTTP {code}: {count}")


sample_logs = [
    200, 200, 200, 201, 204,
    301, 302,
    400, 401, 403, 404, 404,
    500, 500, 502, 503,
    200, 201, 404
]

analyze_status_codes(sample_logs)
