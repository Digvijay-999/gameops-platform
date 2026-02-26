// // Simulate async operation (like DB call or API request)
// const delay = (ms) => {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// };

// // Simulate fetching user data from database
// const fetchUserFromDB = async (userId) => {
//   await delay(1000); // simulate DB latency

//   return {
//     id: userId,
    // name: "Test User",
//   };
// };

// module.exports = {
//   delay,
//   fetchUserFromDB,
// };
const delay= (ms) =>{
  return new Promise((resolve)=>{
    setTimeout(resolve,ms);
  });
};
const fetchUserFromDB = async (userId) => {
  await delay(1000);

  return{
    id: userId,
    name: " Loda ",
  };
};
module.exports={
  delay,
  fetchUserFromDB,
};