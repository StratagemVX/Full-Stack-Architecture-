function present(reply) {
  if (reply.status === 200) return "₹" + reply.total
  return reply.error
}
export {present}
