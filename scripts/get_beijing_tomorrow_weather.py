#!/usr/bin/env python3
"""Fetch tomorrow's Beijing weather from Open-Meteo and save to CSV."""

from __future__ import annotations

import csv
import json
import sys
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from urllib.parse import urlencode
from urllib.request import urlopen

LAT = 39.9042
LON = 116.4074
TZ = "Asia/Shanghai"


def tomorrow_date_str() -> str:
    now = datetime.now(ZoneInfo(TZ))
    tomorrow = now.date() + timedelta(days=1)
    return tomorrow.isoformat()


def fetch_forecast(date_str: str) -> dict:
    params = {
        "latitude": LAT,
        "longitude": LON,
        "timezone": TZ,
        "daily": [
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_sum",
            "weathercode",
        ],
        "start_date": date_str,
        "end_date": date_str,
    }
    query = urlencode(params, doseq=True)
    url = f"https://api.open-meteo.com/v1/forecast?{query}"
    with urlopen(url) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data


def write_csv(data: dict, path: str) -> None:
    daily = data.get("daily", {})
    dates = daily.get("time", [])
    if not dates:
        raise RuntimeError("No daily data returned from Open-Meteo.")

    row = {
        "date": dates[0],
        "temp_max_c": daily.get("temperature_2m_max", [None])[0],
        "temp_min_c": daily.get("temperature_2m_min", [None])[0],
        "precip_mm": daily.get("precipitation_sum", [None])[0],
        "weathercode": daily.get("weathercode", [None])[0],
    }

    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "date",
                "temp_max_c",
                "temp_min_c",
                "precip_mm",
                "weathercode",
            ],
        )
        writer.writeheader()
        writer.writerow(row)


def main() -> int:
    date_str = tomorrow_date_str()
    try:
        data = fetch_forecast(date_str)
        out_path = "beijing_tomorrow_weather.csv"
        write_csv(data, out_path)
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    print(f"Saved: {out_path} (date: {date_str})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
