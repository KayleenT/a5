# A5
## Authors
Names: Kayleen Tran, Jackie Giang

Emails: kaylett3@uci.edu, jackieg4@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
   - We used React Native with Expo.

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
   Requirements:
   - Node.js (LTS version)
   - To use the ios simulator: A Mac with Xcode installed. Open Xcode once so it can finish setup and install and ios simulator.
   - Or, to use a phone: install the Expo Go app (no Xcode needed).

   Instructions for macOS:
   1. install packages:
      - npm install
   2. start app by entering this in the terminal inside the project directory:
      - npx expo start
   3. from the project terminal press i to open it in the ios simulator, or scan the qr code with Expo Go (with the camera app on iPhone)
      - use shift + i and use the arrow keys in terminal to navigate been different simulator devices
        
   Windows without Xcode using Iphone:
   Steps may vary due to permissions
   1. install packages:
      - npm.cmd install
   2. start app by entering this in the terminal inside the project directory:
      - npx.cmd expo start
   3. scan the qr code with Expo Go (with the camera app on iPhone)
  
    Additional Notes:
   - Node.js and npm must be installed before running the application.
   - When using a physical iPhone, ensure that your computer and iPhone are connected to the same Wi-Fi network when using the default LAN connection.
   - Windows commands use .cmd to avoid potential PowerShell execution policy restrictions. Standard npm and npx commands may also work depending on your system configuration.
   - If prompted to log in to Expo, follow the on-screen instructions or run npx expo login (npx.cmd expo login on Windows if PowerShell restricts script execution).
  

3 . How long, in hours, did it take you to complete this assignment?
    - this project took about 35 hours.

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
    - React Native Documentation: https://reactnative.dev/docs/getting-started
    - Expo Documentation: https://docs.expo.dev/
    - Expo Development and Setup: https://docs.expo.dev/get-started/start-developing/ & https://docs.expo.dev/get-started/set-up-your-environment/
    - React Native Components Documentation: https://reactnative.dev/docs/components-and-apis
    - React Native Stylesheet Documentation: https://reactnative.dev/docs/stylesheet

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
    - N/A

## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
    - Font: We used a custom font, Alte Haas Grotesk Bold, for headings, buttons and important numbers. Smaller text uses Helvetica Neue so it's easy to read.
    - Colors: The app has a pale yellow background (#F8FFD5) with black for text, borders and buttons. Delete buttons are red.
    - Other CSS: We used thin black borders and divider lines to give the app a clean magazine look, rounded pill-shaped buttons and filter chips, and soft shadows on buttons and cards so they look tappable.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
    - Button component (used for main actions like "plan an outfit", "save outfit", "add clothing item")

Clothing item cards (used in both the closet view of all saved clothes as well as to be visually put together for planned outfits)

9. pages.
    - Main home page, closet page, add item page, clothing item focus page, outft planning page, saved looks page, 

10. interactive feature(s).
    - filter clothing items based on category

### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
    - We used local device storage, using react native's async storage package. this feature meaningfully impacts the user experience because the apps's central goal is to keep a saved log of all the user's
      clothing items and planned upcoming outfits, in order to keep their clothing organized and maintain a closet of practical selections. 

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

Principle 1: User experience (UX) design
    - Why: People use a closet app on their phone, often while getting dressed or planning their day. It needs to be quick, easy to use with one hand, and hard to mess up. So we followed Apple's Human Interface Guidelines for mobile design.

    - How:
      - Bottom tab bar: The main pages and the add button are at the bottom of the screen, where your thumb can easily reach them.
      - Bottom sheets: Tapping "+" and picking a time open sheets from the bottom, so you stay on the same screen instead of jumping to a new page.
      - Confirming before deleting: Deleting a piece or outfit asks you to confirm first, so you can't lose data by accident.
      - Clear feedback: Buttons fade when pressed, selected filters turn black, selected pieces get a check mark, and an error message appears if a required field is missing.
      - Helpful home page: The home page shows your next outfit and a piece you haven't worn in a while, so the important information is right there.

Principle 2: Accessibility
      - High color contrast: Our black and pale yellow color scheme has a contrast ratio of about 20:1, well above WCAG's AAA standard of 7:1. Error messages and placeholder
      text also meet AAA, and delete buttons meet AA. This makes the app easier to read for users with low vision or in bright sunlight.

