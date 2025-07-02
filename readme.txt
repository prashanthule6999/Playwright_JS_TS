#Install playwright
npm cache clean --force
npm install -g npm@latest
npm install playwright
npm init playwright@latest --yes "--" . '--quiet' '--browser=chromium' '--browser=firefox' '--browser=webkit' '--gha'  

#Install excel plugin
npm install exceljs --savedev

#When we want to run in ui mode
npx playwright test --ui

#Install 3rd party allure plugin
npm i -D @playwright/test allure-playwright 
npm install -g allure-commandline --save-dev
allure generate ./allure-results --clean  
allure open ./allure-report  

#When we want to run test having tags use --grep@TagName
npx playwright test tests/ClientApp.spec.js --grep=@Web     

#When we want to run test with chrome browser mention the property in playwright.config.js
npx playwright test tests/ClientApp.spec.js --project=chrome     

#When we want to run test with specific config file mention file name with --config playwright.config.js
npx playwright test tests/ClientApp.spec.js --config playwright.config.js     

#When we want to run test with headed mode
npx playwright test --headed

#When we want to run test in debug mode
npx playwright test --debug

#when we want to run configured scripts in package.json
npm run WebTest #this cmd will trigger test configured in package.json having script property


#Jenkins Setup
1st download Jenkins war file
get to respective directory

#CMD to start Jenkins
java -jar Jenkins.war -httpPort=9090

#Once started go to browser
localhost:9090


#Install cucumber using cmd
npx cucumber-js --exit #this cmd will trigger the feature file 


#to run specific feature file
npx cucumber-js features/Error_Validations.feature --exit 

#to run feature files with specific tags
npx cucumber-js --tags="@Validation" --exit
npx cucumber-js --tags "@Validation" --exit

# for Tagging refer link https://github.com/cucumber/cucumber-js
# for playwright info refer link https://playwright.dev/docs/intro

#Running test in parallel
npx cucumber-js  features/E2E_Shopping.feature --parallel=3 --exit
note : Make sure there is no tags in before hook if running without hooks 

#HTML cucumber report
npx cucumber-js  features/E2E_Shopping.feature --parallel=3 --exit --format html:fileName.html

#Retry fail test using --retry=1
npx cucumber-js  features/E2E_Shopping.feature --parallel=3 --exit --format html:cucumber-report.html --retry=1