import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const EMAIL = "tanreet0902.be23@chitkara.edu.in";

function fibonacci(n) {
  let result = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    let temp = a + b;
    a = b;
    b = temp;
  }
  return result;
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function hcf(arr) {
  return arr.reduce((a, b) => gcd(a, b));
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function lcmArray(arr) {
  return arr.reduce((a, b) => lcm(a, b));
}

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input"
      });
    }

    if (body.fibonacci !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(body.fibonacci)
      });
    }

    if (body.prime !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: body.prime.filter(isPrime)
      });
    }

    if (body.hcf !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: hcf(body.hcf)
      });
    }

    if (body.lcm !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: lcmArray(body.lcm)
      });
    }

    return res.status(400).json({
      is_success: false,
      message: "Invalid key"
    });

  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: "Server error"
    });
  }
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
