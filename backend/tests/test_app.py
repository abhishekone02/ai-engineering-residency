
import unittest
from unittest.mock import MagicMock, patch
from datetime import datetime, timezone

from app import app


class InterviewPrepAPITests(unittest.TestCase):

    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    @patch("app.get_db_connection")
    def test_health_endpoint(self, mock_connection):
        mock_connection.return_value.__enter__.return_value = MagicMock()

        response = self.client.get("/api/health")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json["status"], "success")

    @patch("app.get_db_connection")
    def test_successful_registration(self, mock_connection):
        mock_cursor = MagicMock()
        mock_cursor.fetchone.return_value = (
            101,
            datetime.now(timezone.utc)
        )

        mock_connection.return_value.__enter__.return_value.cursor.return_value.__enter__.return_value = mock_cursor

        response = self.client.post(
            "/api/register",
            json={
                "name": "Test User",
                "email": "test@example.com",
                "role": "Software Developer"
            }
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json["status"], "success")
        self.assertEqual(response.json["id"], 101)

    def test_missing_required_fields(self):
        response = self.client.post(
            "/api/register",
            json={"name": "Test User"}
        )

        self.assertEqual(response.status_code, 400)

    def test_invalid_email(self):
        response = self.client.post(
            "/api/register",
            json={
                "name": "Test User",
                "email": "invalid-email",
                "role": "Software Developer"
            }
        )

        self.assertEqual(response.status_code, 400)

    def test_invalid_role(self):
        response = self.client.post(
            "/api/register",
            json={
                "name": "Test User",
                "email": "test@example.com",
                "role": "Pilot"
            }
        )

        self.assertEqual(response.status_code, 400)


if __name__ == "__main__":
    unittest.main()
