
let currentPage = 1;
function goToPage(pageNum) {
  document.getElementById("page" + currentPage).classList.remove("active");
  document.getElementById("page" + pageNum).classList.add("active");
  currentPage = pageNum;
}
window.onload = () => {
  document.getElementById("page1").classList.add("active");
};
