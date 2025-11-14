const {ZodError} = require("zod");

// await schema.parseAsync(req.body);
// This middleware validates the request body against the defined schema
// If the validation fails, it throws an error with a status code of 400 and a message indicating the validation error
// If the validation passes, it calls the next middleware in the stack


const validate = (schema) =>async (req,res,next)=> {
    try {
        const parseBody = await schema.parseAsync(req.body);
        req.body = parseBody;
        next();
    } catch (err) {
        if (err instanceof ZodError) {
        const message = err.issues[0].message;  // direct message nikaalo
        // return res.status(400).json({ msg: message });
        next({status:400 ,message});
      }

     // agar error Zod ka nahi hai to fallback
     const error= "something went wrong";
      next({error});
    }
};

module.exports = validate;