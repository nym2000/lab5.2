Question: How did event.preventDefault() help in handling form submission?
Ans: The event.preventDefault() function allowed us to add additional JavaScript functionality, which the default HTML behavior would not have allowed us to do.

Question: What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
Ans: JS-based validation gives the coder more control over the behavior, such as being able to define the conditions, specify error messages, etc. Using a combination is likely the best approach.

Question: Explain how you used localStorage to persist and retrieve the username. 
Ans: On a successful submit, I saved the username in the localStorage. Once the page refreshed, the function to load the saved username was called to check if a username was already stored, and if so, it would get populated in the form.

Question: What are the limitations of localStorage for storing sensitive data?
Ans: Information in the localStorage in stored in plain-text, making it likely that threat actors would be able to read the data from it, therefore localStorage should only be used for non-sensitive information.

Question: Describe a challenge you faced in implementing the real-time validation and how you solved it.
Ans: It was mostly figuring out the structure of the real-time validation that seemed difficult at first. Initially I did not start the validations off as functions but since I had to call them again during submit, I wrapped them in functions. For the password fields, I had to also add a condition to check the Confirm Password field when a user enters matching passwords in both fields but goes back to change the main password field.

Question: How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
Ans: By having the right conditions and being clear about what exactly the errors were.