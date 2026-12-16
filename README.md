# BMI Calculator

**Name:** (your name)
**Group:** (your group)

## Objective
To learn routing and HTTP requests in Node.js with Express.

## How to run
1. `npm install`
2. `node app.js`
3. Open http://localhost:3000

## Steps

### Step 1: Creating the project
I ran `npm init -y` and `npm install express`.
### Step 2: Express server
I made `server.js` and the server listens on port 3000.

### Step 4: Routes and validation
`GET /` shows the form. `POST /calculate-bmi` checks that weight and height are positive numbers and calculates BMI.

![alt text](image.png)

![alt text](image-1.png)

### Step 5: Result
BMI = weight / (height * height). The page shows the number and category.

![alt text](image-2.png)
### Step 6: Design
I added CSS. Blue is underweight, green is normal, yellow is overweight, red is obese. There is also an alert for wrong input.

![alt text](image-3.png)
![alt text](image-4.png)
![alt text](image-5.png)
![alt text](image-6.png)


