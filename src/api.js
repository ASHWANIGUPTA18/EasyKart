import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export function getProductData(id) {
  return axios
    .get(`${BASE_URL}/products/${id}`)
    .then(function (response) {
      return response.data;
    });
}

export function getProductsByIds(ids) {
  if (!ids || ids.length === 0) {
    return Promise.resolve([]);
  }
  // Fetch each product individually and combine results
  const promises = ids.map((id) =>
    axios.get(`${BASE_URL}/products/${id}`).then((res) => res.data)
  );
  return Promise.all(promises);
}

export function getProductList(sortBy, search, page, sortType) {
  const limit = 12;
  const skip = page ? (page - 1) * limit : 0;

  let url = `${BASE_URL}/products`;
  let params = { limit, skip };

  if (search) {
    url = `${BASE_URL}/products/search`;
    params.q = search;
  }

  if (sortBy) {
    params.sortBy = sortBy;
    params.order = sortType === "desc" ? "desc" : "asc";
  }

  return axios
    .get(url, { params })
    .then(function (response) {
      // Return in format compatible with the app
      return {
        data: response.data.products,
        meta: {
          total: response.data.total,
          last_page: Math.ceil(response.data.total / limit),
        },
      };
    });
}

// Cart functions - using localStorage only since myeasykart.codeyogi.io is unavailable
export function saveCart(cart) {
  // Store cart in localStorage and return a resolved promise
  localStorage.setItem("my-cart", JSON.stringify(cart));
  return Promise.resolve(cart);
}

export function getCart() {
  // Get cart from localStorage and return a resolved promise
  const savedDataString = localStorage.getItem("my-cart") || "{}";
  const savedData = JSON.parse(savedDataString);
  return Promise.resolve(savedData);
}
