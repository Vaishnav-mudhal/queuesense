from dataclasses import dataclass
from datetime import datetime


@dataclass
class PredictionService:
    def predict_wait_time(self, current_queue: int, average_service_time: int, staff_available: int, historical_avg: int = 0, hour: int | None = None, day_of_week: int | None = None) -> int:
        hour = hour if hour is not None else datetime.now().hour
        day_of_week = day_of_week if day_of_week is not None else datetime.now().weekday()

        base = max(current_queue * average_service_time, 0)
        staff_factor = max(staff_available, 1)
        historical_factor = historical_avg or average_service_time * 0.8
        time_factor = 1.0 + max(0, hour - 12) * 0.02 if hour >= 12 else 1.0 - (12 - hour) * 0.01
        weekday_factor = 1.1 if day_of_week >= 5 else 1.0
        estimated = (base / staff_factor) * 0.6 + historical_factor * 0.4
        estimated *= time_factor * weekday_factor
        return max(int(estimated), 5)
