fetch("http://localhost:3000/api/orders")
  .then((r) => r.json())
  .then((d) => {
    console.log("RESPONSE SUCCESS:", d.success);
    console.log("TOTAL ORDERS:", d.data?.orders?.length);
    process.exit(0);
  })
  .catch((err) => {
    console.error("FETCH ERROR:", err);
    process.exit(1);
  });
