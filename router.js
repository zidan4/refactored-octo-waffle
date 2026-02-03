import express from "express";
import { Router } from "express";


const  router = Router( );

router.get("/users", 
  query("filter").isString( ).notEmpty( ).isLength({min: 3, max:10}).withMessage("too short"), 
(req, res) => {
    const result = validationResult(req); //handling errors
    console.log(result)

    if( !result.isEmpty( )) return res.status(400).send({errors: result.array( )})
    //const data = matchedData(req);
    //console.log(data) // replace ...body with data on put, patch and delete requests

    const { filter, value } = req.query;
    if( filter && value ) {
      const filteredUsers = users.filter( u => {
        const fieldValue = u[filter];
        if (fieldValue == null) return false;
        return String(fieldValue).toLowerCase().includes(value.toLowerCase());
      });
      return res.status(200).json( filteredUsers );
    }
    res.status(200).json(users);
})

router.get("/users/:id", (req, res) => {
  const { params: { id } } = req;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return res.status(400).send({msg: "invalid input"});
  const found = users.find( u => u.id === parsedId)
  if( !found) return res.status(400).send("user not found")
  return res.send(found)
});

export default router;
