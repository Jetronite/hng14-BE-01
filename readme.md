# 🚀 Backend Wizards — Stage 0

## API Integration & Data Processing

This project implements a **single GET endpoint** that integrates with an external API, processes the response, and returns a structured result.

---

## 🧠 Overview

The API consumes data from the **Genderize API** and transforms it into a clean, standardized format with additional computed fields.

Key focus areas:

* External API integration
* Data transformation
* Error handling
* Performance & reliability

---

## 📡 Endpoint

### Classify Name

```http
GET /api/classify?name={name}
```

---

## ✅ Success Response

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-01T12:00:00Z"
  }
}
```

---

## ⚙️ Processing Logic

The API performs the following transformations:

* Extracts:

  * `gender`
  * `probability`
  * `count` → renamed to `sample_size`

* Computes:

  * `is_confident`

    * `true` when:

      * `probability >= 0.7`
      * `sample_size >= 100`
    * otherwise `false`

* Generates:

  * `processed_at`

    * Current timestamp
    * UTC format
    * ISO 8601 standard

---

## ❌ Error Handling

All errors follow a consistent structure:

```json
{
  "status": "error",
  "message": "<error message>"
}
```

### Error Cases

| Status Code | Scenario                          |
| ----------- | --------------------------------- |
| 400         | Missing or empty `name` parameter |
| 422         | `name` is not a valid string      |
| 422         | No prediction available           |
| 500         | Internal server error             |
| 502         | Upstream API failure              |

---

## ⚠️ Edge Cases

If the external API returns:

* `gender: null`
* `count: 0`

The API responds with:

```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

---

## 🔐 Additional Requirements

* CORS enabled:

  ```http
  Access-Control-Allow-Origin: *
  ```

* Response time:

  * Under **500ms** (excluding external API latency)

* Reliability:

  * Must handle multiple concurrent requests without crashing

---

## 🛠 Tech Stack

* Node.js
* Express
* Axios
* CORS

---

## 🚀 Live API

👉 *[Add your deployed base URL here]*
Example:

```
https://yourapp.domain.app/api/classify?name=john
```

---

## 📂 Repository

👉 *[Add your GitHub repository link here]*

---

## 🧪 Testing

Before submission, ensure:

* Endpoint is reachable publicly
* All response formats match specification
* Error handling works correctly
* Edge cases are handled
* CORS is enabled

---

## 📊 Evaluation Criteria

| Category                 | Points  |
| ------------------------ | ------- |
| Endpoint Availability    | 10      |
| Query Parameter Handling | 10      |
| External API Integration | 20      |
| Data Extraction Accuracy | 15      |
| Confidence Logic         | 15      |
| Error Handling           | 10      |
| Edge Case Handling       | 10      |
| Response Format          | 10      |
| **Total**                | **100** |

---

## 📅 Deadline

**April 16, 2026 — 11:59 PM (WAT)**

---

## 📌 Submission Checklist

* [ ] Live API URL
* [ ] GitHub repository
* [ ] Correct response format
* [ ] All edge cases handled
* [ ] CORS enabled

---

## 🙌 Notes

* This is a **single endpoint project**, not a full backend system
* Focus is on **correctness, structure, and reliability**
* Designed to meet strict automated grading requirements

---

## 🧭 Acknowledgment

Backend Wizards Challenge — Stage 0
Focused on building strong backend fundamentals through real-world API integration.