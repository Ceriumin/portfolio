---
name: Project Treble
featured: true
summary: Smart Bluetooth device for musical instruments
status: Ongoing passion project
tech: React Native, TypeScript, Redux, Arduino, C++
---

Treble is an ongoing project designed as a smart device aimed to be placed on the instrument nicely and passively collect information such as playtime, climate, and other musical metrics. This will connect to a mobile phone via an application to display this data using Bluetooth BLE. I have created a prototype and aim to research and expand the capabilities and functionalities, with the aim of one day selling it to other customers.

For now it contains an ESP32 wired up to a Clock Module, Humidity + Temperature module and currently a piezoelectric sensor wired up to a non-inverting op-amp. The ESP32 simply runs a Fast-Fourier Transform on the sensor data to extract the musical metrics and use that data to show tuning information and log when the user begins playing etc.

It has been a major passion project of mine, as well as a way to scratch my own itch, as I tend to procrastinate playing on the Guitar and sometimes forget to or am unmotivated, and need a way to hold myself accountable. I really like fitness trackers and other IOT devices similar to the likes of this, and thought about creating such a device, and one day looking at customer feedback and gauging demand to sell it one day.
