import "server-only"

// Reused by models that store money, stock or quantities as whole numbers
export const wholeNumber = {
    validator: Number.isInteger,
    message: "{PATH} must be a whole number",
}

// Users live in Better Auth's "user" collection. We store the user id as a
// plain ObjectId and don't set a ref, since that collection isn't a mongoose model.
