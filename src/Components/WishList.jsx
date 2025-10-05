import React from "react";
import { useDispatch,useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { AiFillDelete } from "react-icons/ai";
import { removeItem } from "../store/cartSlice";

const WishList = () => {
  let cartProducts = useSelector((state) => {
    return state.cart;
  });
  console.log(cartProducts);

  let dispatch =useDispatch()
  let handleDelete = ( reduxItemId ) => {
    dispatch(removeItem(reduxItemId))
  }

  return (
    <div>
      {cartProducts.length !== 0 ? (
        <section className="products">
          {cartProducts.map((products) => (
            <Card
              key={products.id}
              style={{ width: "18rem" }}
              className="product"
            >
              <center>
                <Card.Img
                  variant="top"
                  src={products.image}
                  style={{ width: "9rem", height: "12rem" }}
                />
              </center>
              <Card.Body>
                <Card.Title>{products.title}</Card.Title>
                <Card.Text style={{ overflow: "scroll", height: "200px" }}>
                  ${products.price}
                </Card.Text>
              </Card.Body>
              <Card.Footer
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  alignItems: "center",
                }}
              >
                <Button
                  variant="danger"
                  onClick={() => {
                    handleDelete(products.id);
                  }}
                >
                  {" "}
                  <AiFillDelete />{" "}
                </Button>
              </Card.Footer>
            </Card>
          ))}
        </section>
      ) : 
      <h1> Please Purchase Something </h1>
    }
    </div>
  );
};

export default WishList;
