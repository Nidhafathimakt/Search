import { useEffect, useRef, useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=12")
      .then((res) => res.json())
      .then((product) => setData(product));
  }, []);
  const listRef = useRef(null);
  const [searchData, setSearchData] = useState("");
  const [searchList, setSearchList] = useState([]);

  const search = (e) => {
    const value = e.target.value;
    setSearchData(value);
    const filtered = data.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );
    setSearchList(filtered);
  };

  return (
    <>
      <div className="main-container">
        <div className="phone">
          <div className="screen">
            <div className="speeker"></div>
            <input
              className="mt-4 ms-4 ps-3"
              type="text"
              onChange={search}
              value={searchData}
              placeholder="Search..."
              style={{fontSize:"10px", width:"75%"}}
            />
            <div className="container d-flex">
              <div className="productList" ref={listRef}>
                {(searchData ? searchList : data).length === 0 ? (
                  <h2 className="text-white mt-5" style={{fontSize:"15px", marginLeft:'80px'}}>No items</h2>
                ) : (
                  (searchData ? searchList : data).map((item) => (
                    <div key={item.id}>
                      <hr style={{ color: "grey" }} />
                      <div className="d-flex gap-2">
                        <img
                          src={item.image}
                          style={{
                            height: "60px",
                            objectFit: "contain",
                            borderRadius: "40px",
                          }}
                          alt=""
                        />
                        <h5 style={{ fontSize: "10px", color: "white" }}>
                          {item.title}
                        </h5>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
        <h2 className="title-text">
          Filtering a List <br /> With a Text <br /> Input
        </h2>
      </div>
    </>
  );
}

export default App;
