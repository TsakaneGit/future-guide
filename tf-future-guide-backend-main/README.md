# TF Future Guide Backend

Welcome to the backend for the TF Future Guide project!  
This ASP.NET Core Web API empowers students to discover STEM careers, explore top universities, and access curated educational resources—tailored for the South African context.

## 🚀 Features

- **STEM Career Explorer:**  
  Browse detailed information about STEM careers, including required skills, education paths, salary ranges, and job growth.

- **University Finder:**  
  Search and compare universities, their STEM programs, research opportunities, fees, and admission requirements.

- **Resource Hub:**  
  Access a collection of learning resources, categorized by cost, language, and relevance to South Africa.

- **OpenAPI/Swagger Documentation:**  
  Instantly explore and test the API via the built-in Swagger UI.

## 🛠️ Tech Stack

- ASP.NET Core 8 Web API
- Entity Framework Core
- Swagger/OpenAPI for API docs

## 🏁 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/techbridlefoundation/tf-future-guide-backend.git
   cd tf-future-guide-backend
   ```

2. **Run the backend:**
   ```bash
   dotnet run --project FutureGuideBackend
   ```

3. **Explore the API:**
   - Visit [https://localhost:5001/swagger](https://localhost:5001/swagger) (or the port shown in your terminal) for interactive API docs.

## 📁 Project Structure

```
tf-future-guide-backend/
  FutureGuideBackend/
    Models/         # Data models: Career, University, Resource
    Context/        # Database context
    Properties/     # Launch settings
    appsettings.*   # Configuration files
    Program.cs      # API entry point
    *.csproj        # Project file
  tf-future-guide.sln
  README.md
```

## 🌍 About

TF Future Guide is designed to help South African students make informed decisions about their future in STEM fields.  
Whether you’re a learner, educator, or career advisor, this API is your gateway to opportunity!

---

Feel free to customize this further for your organization or add more usage instructions!