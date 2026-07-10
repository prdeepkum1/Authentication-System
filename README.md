# Authentication System

A secure authentication system built using Node.js, Express, and MongoDB. This project implements JWT-based authentication along with OTP-based email verification to ensure secure user login and registration.

## Features

* User Signup & Login
* JWT-based Authentication
* OTP-based Email Verification
* Secure Cookie Handling
* Environment Variable Configuration
* Request Logging with Morgan

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JSON Web Token (JWT)
* Nodemailer
* dotenv
* cookie-parser
* morgan

## Installation

1. Clone the repository:

```bash
git clone https://github.com/prdeepkum1/Authentication-System.git
```

2. Navigate to the project folder:

```bash
cd Authentication-System
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```
## Environment Variables

Create a `.env` file in the root directory and add:
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```
## Testing

You can use Postman or any API testing tool to test the APIs.
![image alt](https://github.com/prdeepkum1/Authentication-System/blob/aede5c8171d52c5ec19bc553ed52a59c3395e00f/Screenshot%202026-07-10%20160311.png)

