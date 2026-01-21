import { fetchData } from "../service.js";

test("fetchData returns object", () => {
  const data = fetchData();
  if (!data.value) throw new Error("No value");
});
