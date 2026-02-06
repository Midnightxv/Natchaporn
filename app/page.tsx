function Hompage() {
  return (
    <div>
      <div className="text-center mt-5 p-3">
        <h1 className="text-4xl">ยินดีต้อนรับสู๋แอปของฉัน</h1>
        <p className="text-lg mt-2">นี่คือ Next.js ที่เขียนเพื่อการเรียน</p>
      </div>
      <div className="text-center text-2xl mt-6 text-blue-500">
        <a href="/light">บทเรียนที่ 1 State ของการเปิด / ปิด</a>
      <br></br>
        <a  href="/count">บทเรียนที่ 2 State ของการเพิ่มลดตัวเลข</a>
        <br></br>
        <a href="/form">บทเรียนที่ 3 Form การสมัครสมาชิก</a>
        <br></br>
        <a href="/text">บทเรียนที่ 4 การแสดงผลข้อความ</a>
        <br></br>
        <a href="/jikan">บทเรียนที่ 5 การดึงข้อมูลจาก API ภายนอก</a>
        <br></br>
        <a href="/news">บทเรียนที่ 6 การดึงข่าวสารจาก API ภายนอก</a>
        <br></br>
        <a href="/steam">บทเรียนที่ 7 การดึงข้อมูลจาก Steam API</a>
      </div>
    </div>
  );
}

export default Hompage;