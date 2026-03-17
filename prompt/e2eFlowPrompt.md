# 🤖 Playwright MCP – End-to-End Automation Prompt Guide

---

## 📌 Pre-condition

This document contains various prompts that guide you through different steps using multiple MCP servers and Playwright Agents to create automation scripts using the user story.

---

# 🚀 Step 1: Read User Story

## 🧠 Prompt
Read the user story from the path: story/userStory.md

---

## 🎯 Outcome

- Summary of User Story  
- Application URL and credentials  
- Features that need to be tested  

---

# 🧪 Step 2: Create Test Plan

## 🧠 Prompt

Using `userStory.md`, create a test plan using:

**Agent:** `playwright-test-planner`

Save the file at: testPlan/test-plan.md

---

## 🎯 Outcome

- Test Plan document created  
- Includes:
  - ✅ 1 Positive Test Case  
  - ❌ 1 Negative Test Case  

Each test case must include:
- Test Case ID  
- Steps  
- Expected Result  
- Actual Result  

---

# 🔍 Step 3: Perform Sanity Testing

## 🧠 Prompt

Using the test plan: testPlan/test-plan.md


Execute all test cases using:

**MCP:** Playwright MCP  

Follow each step exactly as defined in the test plan.

---

## 🎯 Outcome

- Execution results for all test cases  
- Actual Result matches Expected Result  
- Screenshots for validation  
- Logs for any issues encountered  

---

# 💻 Step 4: Generate Playwright Test Script (JavaScript)

## 🧠 Prompt

Create Playwright test scripts using:

**Agent:** `playwright-test-generater`

---

## 🔄 Steps to Follow

1. Review test plan:testPlan/test-plan.md
2. Review sanity execution results  
---

## 🎯 Outcome

- Generate Playwright JavaScript scripts for each test case  
- Use Test Case IDs from test plan  
- Save scripts under: tests/automationScript/


---

## ✅ Best Practices

- Use reliable and stable selectors  
- Use proper assertions  
- Follow clean coding standards  
- Add meaningful test descriptions  

---

# 🛠️ Step 5: Execute & Heal Test Cases

## 🧠 Prompt

Run all automation scripts under: tests/automationScript/

If any test fails:

- Use **Agent:** `playwright-test-healer`  
- Fix the failed test case  
- Re-run the test  

Repeat until all tests pass.

---

## 🎯 Outcome

- All test cases executed  
- Failed test cases healed  
- Stable automation suite achieved  

---

## 📊 Deliverables

- Final execution report  
- Summary of healed test cases  
- Logs of failures and fixes  

---

# 📈 Step 6: Generate Test Report

## 🧠 Prompt

Generate a consolidated test report including:

---

## 🎯 Outcome

### 📌 Manual Test Summary
- Total test cases created  
- Positive vs Negative coverage  

### 📌 Automation Test Summary
- Total executed test cases  
- Pass/Fail count  
- Detailed execution results  

---

# 🔗 Step 7: Commit to GitHub Repository

## 🧠 Prompt

Use **GitHub MCP Agent** to commit all generated files.

---

## 📁 Repository Details

https://github.com/cypress1980/20MarchWebinar


---

## ⚙️ Steps to Perform

1. Initialize the repository  
2. Add all changes  git add .
3. Commit changes  git commit -m "Added Playwright MCP E2E automation artifacts"
4. Push to repository 

---

## 🎯 Outcome

- All documents and scripts committed  
- Repository updated with:
- User Story  
- Test Plan  
- Automation Scripts  
- Test Reports