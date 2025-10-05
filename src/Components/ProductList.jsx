import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { LifeLine } from "react-loading-indicators";
import useFetch from "./Custom Hook/useFetch";
import { FaShoppingCart } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/cartSlice";

const ProductList = () => {
  let navigate = useNavigate();
  let { products, error, isLoading, setproducts } = useFetch(
    "http://localhost:5000/products"
  );

  let handleDelete = (id) => {
    axios.delete(`http://localhost:5000/products/${id}`).then(() => {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
        }
      });

      let newProductList = products.filter((products) => products.id !== id);

      setproducts(newProductList);
    });
  };

  let dispatch = useDispatch();

  let cartState = useSelector((state) => {
    return state.cart;
  });

  let addItemToCart = (products) => {
    let checkProduct = cartState.some(
      (cartProduct) => cartProduct.id === products.id
    );

    if (!checkProduct) {
      dispatch(addItem(products));
      Swal.fire({
        title: "Success👍",
        text: "Product Added Successfully 👍❤.",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "Opps❗",
        text: "Product Aldready Added .",
        icon: "success",
      });
    }
  };

  if (isLoading) {
    return (
      <div>
        <center>
          <LifeLine
            color="#32cd32"
            size="large"
            text="Loading..."
            textColor="red"
          />
        </center>
      </div>
    );
  } else {
    return (
      <div>
        <article>
          <span>To Create New Product</span>

          <Button onClick={() => navigate("/newProduct")}> Click Me! </Button>
        </article>
        {products.length !== 0 && (
          <section className="products">
            {products.map((products) => (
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
                    variant="primary"
                    onClick={() => addItemToCart(products)}
                  >
                    {" "}
                    <FaShoppingCart />{" "}
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      navigate(`/update/${products.id}`);
                    }}
                  >
                    {" "}
                    <MdEdit />{" "}
                  </Button>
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
        )}

        {error && <p> {error} </p>}
      </div>
    );
  }
};

export default ProductList;
