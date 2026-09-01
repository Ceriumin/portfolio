---
name: NFC Student ID
featured: true
summary: NFC Student ID application + Reader
status: Dissertation, ongoing
tech: React Native, Kotlin, React, JavaScript, Node.JS, Express.JS, MySQL, Redis, Jest
---

This project was a project as part of my undergraduate dissertation on understanding benefits and drawbacks of replacing plastic RFID cards at my university with on-device NFC credentials. To support the research paper I have also created a demo of the device using React Native as a mock-up of a wallet application on Android (NFC APIs not available for developers on iOS), and took advantage of Native Bridging with Kotlin.

This was also supported by a reader created with a PN532 NFC chip, as well as an ESP32 microcontroller and some other additions like LEDs for feedback, as well as an RTC module. When a phone is tapped against the reader, the reader would verify the transaction to make sure it matches the required payload, and send it over HTTP to a RESTful API server running on my machine, which would do all the required validation and then compare it against a mock database with mock data to determine the students' attendance status.

I really liked the project and have decided to add onto it, with a work-in-progress dashboard using React and exploring other tools like caching using Redis.
