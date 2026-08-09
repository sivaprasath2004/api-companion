# ⚡ Voltage — Modern API Client

A fast, clean, and developer-friendly API testing client built for the browser.

Voltage makes it easy to build HTTP requests, configure parameters and authentication, send requests, and inspect responses — all from a modern, responsive interface.

## ✨ Features

* 🚀 **Fast API Testing** — Build and send HTTP requests directly from your browser.
* 🔀 **Multiple HTTP Methods** — Supports `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`, and `HEAD`.
* 🔗 **Query Parameters** — Add, edit, enable, or disable request parameters.
* 📋 **Custom Headers** — Configure request headers with an easy key/value interface.
* 🔐 **Authentication**

  * Bearer Token
  * Basic Authentication
  * API Key
  * No Authentication
* 📦 **Request Bodies**

  * JSON
  * Raw text
  * Form Data
  * URL-encoded
  * No body
* 📊 **Response Inspector**

  * HTTP status code
  * Status text
  * Response time
  * Response size
  * Response headers
  * Parsed JSON
  * Raw response
* 🔍 **Response Search** — Quickly find content inside responses.
* 📋 **Copy Responses** — Copy formatted response data to the clipboard.
* 💾 **Download Responses** — Save response data locally as JSON.
* 🕘 **Request History** — Previously sent requests are stored locally for quick reuse.
* 🌓 **Theme Support** — Modern UI with theme support.
* ⌨️ **Keyboard Shortcut** — Press `Ctrl + Enter` / `Cmd + Enter` to send a request.
* 📱 **Responsive Interface** — Request and response panels adapt to different screen sizes.
* ✨ **Smooth UI** — Uses Framer Motion for loading and interface animations.

## 🖥️ Interface

Voltage is organized around a simple request/response workflow:

```text
┌─────────────────────────────────────────────────────────────┐
│  Voltage                                    Send    Clear   │
├───────────────┬─────────────────────────────────────────────┤
│               │  GET   https://api.example.com/users  Send │
│   History     ├──────────────────────┬──────────────────────┤
│               │                      │                      │
│   Request     │   Request Builder    │   Response Viewer   │
│   History     │                      │                      │
│               │   Params             │   Status             │
│               │   Headers            │   Body               │
│               │   Authorization      │   Headers            │
│               │   Body               │   Raw                │
│               │                      │   Preview            │
└───────────────┴──────────────────────┴──────────────────────┘
```

## 🛠️ Tech Stack

| Technology      | Purpose                            |
| --------------- | ---------------------------------- |
| React 19        | UI development                     |
| TypeScript      | Type-safe development              |
| TanStack Start  | Application framework              |
| TanStack Router | File-based routing                 |
| Vite            | Development and build tooling      |
| Tailwind CSS    | Styling                            |
| Radix UI        | Accessible UI primitives           |
| Axios           | HTTP requests                      |
| Framer Motion   | UI animations                      |
| React Hook Form | Form handling                      |
| Zod             | Validation                         |
| Lucide React    | Icons                              |
| Bun             | Package management and development |

The project is configured as a TypeScript/React application using Vite and TanStack Start.

## 📁 Project Structure

```text
api-companion/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── request/
│   │   ├── response/
│   │   ├── ui/
│   │   └── ApiClient.tsx
│   │
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── routes/
│   │   ├── __root.tsx
│   │   └── index.tsx
│   │
│   ├── services/
│   │   └── apiClient.ts
│   │
│   ├── types/
│   │   └── api.ts
│   │
│   ├── utils/
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   └── styles.css
│
├── package.json
├── bun.lock
├── vite.config.ts
├── tsconfig.json
└── eslint.config.js
```

The source is separated into request/response UI components, API services, shared types, hooks, utilities, routing, and application context.

## 🚀 Getting Started

### Prerequisites

Make sure you have:

* Node.js
* Bun

### Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd api-companion
bun install
```

### Start Development Server

```bash
bun run dev
```

The Vite development server will start the application locally.

### Build for Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

### Lint

```bash
bun run lint
```

### Format

```bash
bun run format
```

These commands are defined directly in the project's `package.json`.

## 🧪 Using Voltage

### 1. Enter an API URL

Enter an endpoint such as:

```text
https://api.example.com/users
```

### 2. Select an HTTP Method

Choose the required method:

```text
GET
POST
PUT
PATCH
DELETE
OPTIONS
HEAD
```

### 3. Configure Parameters

Open the **Params** tab and add query parameters:

```text
page     1
limit    20
search   voltage
```

Only enabled parameters with valid keys are included in the request URL.

### 4. Configure Headers

Add custom HTTP headers from the **Headers** tab:

```text
Content-Type    application/json
Accept          application/json
```

### 5. Configure Authentication

Voltage currently provides configuration for:

* Bearer authentication
* Basic authentication
* API keys
* No authentication

Bearer and Basic authentication are translated into the appropriate `Authorization` header, while API keys can be sent through a header or query parameter.

### 6. Configure the Request Body

For methods that support a body, choose one of:

```text
JSON
Raw
Form Data
URL Encoded
```

Example JSON:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### 7. Send the Request

Click **Send** or use:

```text
Ctrl + Enter
```

On macOS:

```text
Cmd + Enter
```

The application sends the request through Axios and displays the response in the response panel.

## 📡 Response Handling

After a request completes, Voltage displays:

* HTTP status
* Status text
* Response time
* Response size
* Response headers
* Parsed response body
* Raw response data

JSON responses are automatically parsed when possible. If the response cannot be parsed as JSON, the original response is preserved as raw text.

### Response Tabs

The response viewer provides multiple ways to inspect the result:

* **Body**
* **Headers**
* **Cookies**
* **Raw**
* **Preview**

You can also copy the response or download it as a JSON file.

## 🕘 Request History

Voltage automatically saves sent requests to browser local storage.

History entries include the request configuration and can be selected to restore a previous request.

The application keeps up to **50** history entries and avoids storing duplicate entries with the same URL and HTTP method.

## ⚙️ Request Model

Requests are represented using a structured TypeScript model containing:

```text
Request
├── Method
├── URL
├── Query Parameters
├── Headers
├── Authentication
└── Body
```

The API types define HTTP methods, key/value collections, authentication configuration, request body types, request objects, and response objects.

## 🔐 Authentication

### Bearer Token

```text
Authorization: Bearer <token>
```

### Basic Authentication

Voltage creates the standard Basic authentication value from:

```text
username:password
```

### API Key

API keys can be configured to be sent either:

```text
Header
```

or:

```text
Query Parameter
```

## ⏱️ Request Timeout

Requests have a default timeout of **30 seconds**.

If a request times out, Voltage reports:

```text
Request timed out
```

Network failures are also converted into a structured error response instead of crashing the UI.

## 🌐 Browser Compatibility & CORS

Voltage runs API requests from the browser.

Because of this, the target API must allow requests from the browser through the appropriate **CORS** configuration.

If an API does not allow cross-origin browser requests, the browser may block the request even when the endpoint itself is working correctly.

## 🏗️ Architecture

The application follows a component-oriented architecture:

```text
User
 │
 ▼
ApiClient
 │
 ├── Request Builder
 │    ├── Params
 │    ├── Headers
 │    ├── Authorization
 │    └── Body
 │
 ▼
sendRequest()
 │
 └── Axios
      │
      ▼
   API Server
      │
      ▼
   Response
      │
      ▼
ResponsePanel
 ├── Status
 ├── Headers
 ├── Body
 ├── Raw
 └── Preview
```

The main `ApiClient` component manages the active request, response state, loading state, and request history, while the API service handles URL, headers, body construction, Axios execution, response parsing, and error handling.

## 🧩 Development

Install dependencies:

```bash
bun install
```

Start the development environment:

```bash
bun run dev
```

Run linting:

```bash
bun run lint
```

Format the project:

```bash
bun run format
```

Create a production build:

```bash
bun run build
```

## 🤝 Contributing

Contributions are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/my-feature
```

3. Make your changes.
4. Run linting and formatting.

```bash
bun run lint
bun run format
```

5. Build the project.

```bash
bun run build
```

6. Commit your changes.

```bash
git commit -m "feat: add my feature"
```

7. Push your branch and open a Pull Request. 

## 📄 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for details.

## 👨‍💻 Author

Created by **Sivaprasath**.

---

**Voltage** — Build. Send. Inspect. ⚡
