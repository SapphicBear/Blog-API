# List of needed functionality

This is an example of "requirements analysis" for this project!
This information is basically the basis functionality of what the software should do at the end of the project's development cycle.

## Database/Backend

- **USERS** can be an admin or standard user
	- admin **USERS** should make **POSTS** and all **USERS** make **COMMENTS** on those **POSTS**
		- normal **USERS** should not be able to make **POSTS**, but can write **COMMENTS**
		- Only the admin **USER** can make posts on the blog and have access to the blog editor page
		- The admin can delete **COMMENTS** on **POSTS** and set **POSTS** to unpublished
		- admin users have (extending normal users):
			- posts (admin can make multiple posts, a single post has one single author `1:n`)
	- normal **USERS** can make **COMMENTS** on published **POSTS**
		- Users have:
			- username
			- email (NOTE: *non-real data for the sake of this being a practice project*)
			- datejoined
			- comments made (user can make multiple comments, comments belong to one user `1:n`)
- **COMMENTS** can be made by people who do not have accounts, defaulting to the username "Anon"
	- **COMMENTS** have:
		- title
		- body
		- date-created
		- isPublished
		- author
- **POSTS** are made by the admin user and can be commented by any user or non-users
	- **POSTS** have:
		- title
		- body
		- datecreated
		- isPublished
		- author
		- comments (A post has many comments, comments belong to one post `1:n`)

## Frontend GUI related

