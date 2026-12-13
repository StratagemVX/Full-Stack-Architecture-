const catalog = {"price":250,"fee":0,"limit":3,"release":"v1"}
function quote(input, catalog) {
  const n = input.qty
  if (!Number.isInteger(n) || n < 1) {
    return {status:400, error:"Enter a whole positive quantity"}
  }
  if (n > catalog.limit) return {status:409, error:"Over limit"}
  return {status:200, total:n * catalog.price + catalog.fee}
}
export {quote,catalog}
