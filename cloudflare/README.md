# ตั้งเวลาเริ่มคบกันบน Cloudflare D1

เว็บเดิมอยู่ที่ GitHub Pages ได้ ใช้ Cloudflare เฉพาะการอ่านและบันทึกเวลา
ทำขั้นตอนต่อไปนี้ก่อนเปลี่ยน index.html บนเว็บจริง

1. เข้า https://dash.cloudflare.com/ เลือก Storage & Databases → D1 SQL Database → Create database ตั้งชื่อ rakmhu
2. เข้า Workers & Pages → Create → Worker สร้างจาก Hello World ตั้งชื่อ rakmhu-clock จากนั้น Edit code แล้วแทนที่โค้ดทั้งหมดด้วยเนื้อหา worker.js ในโฟลเดอร์นี้ กด Deploy
3. เปิด Worker → Bindings → Add binding → D1 database ตั้งชื่อตัวแปร DB เลือกฐานข้อมูล rakmhu แล้วบันทึกและ Deploy ตารางจะสร้างเองเมื่อเรียกใช้งานหลังปีใหม่
4. เลือกวิธีเชื่อมต่อหนึ่งวิธี
   - ถ้า rakmhu.puntheerased.com ใช้ DNS ของ Cloudflare และเปิด Proxy อยู่แล้ว ให้เพิ่ม Worker Route เป็น rakmhu.puntheerased.com/api/together* บนโซน puntheerased.com ใช้ index.html ได้เลย อย่าเปลี่ยนทั้งโดเมนให้ชี้ไปที่ Worker
   - ถ้าไม่ได้ใช้ Proxy ให้คัดลอก URL ที่ลงท้ายด้วย workers.dev จากหน้า Worker แล้วแก้บรรทัด const clockApi ใน index.html เป็น URL เต็ม เช่น const clockApi = 'https://rakmhu-clock.YOUR-SUBDOMAIN.workers.dev/api/together'; แทนที่ YOUR-SUBDOMAIN ด้วยค่าจริง โค้ดรองรับต้นทาง https://rakmhu.puntheerased.com และ https://puntheerased.github.io
5. แนะนำให้ป้องกันคนอื่นกดเริ่มก่อน โดยเพิ่ม Secret ชื่อ START_KEY ใน Settings → Variables and Secrets ของ Worker ใช้ค่าที่สุ่มยาวอย่างน้อย 32 ตัวอักษรภาษาอังกฤษและตัวเลข แล้ว Deploy ส่งลิงก์ https://rakmhu.puntheerased.com/#start=YOUR_KEY ให้คนที่จะกดตกลงครั้งแรกทางส่วนตัว โดยแทน YOUR_KEY ด้วยค่าที่ตั้งไว้ ห้ามใส่ค่าจริงใน GitHub หากไม่ตั้ง Secret ใครก็เริ่มนับเวลาได้หลังปีใหม่ ผู้ที่เข้าถึง URL ของ API จะอ่านเวลาได้เสมอ
6. เปิด URL ของ API ในเบราว์เซอร์ ควรเห็น JSON ที่มี since เป็น null และ now เป็นตัวเลข การเปิดดูจะไม่เริ่มนับเวลา ก่อนปีใหม่ให้ตรวจการผูก DB ในหน้าจอ Bindings ด้วย เพราะระบบยังไม่เรียกฐานข้อมูล อย่าส่ง POST ทดสอบไปฐานจริงหลังปีใหม่
7. อัปโหลด index.html, CNAME และ music/ ไป GitHub Pages โดยคงตำแหน่งไฟล์เดิม เก็บโฟลเดอร์ cloudflare และ test.html ไว้นอกเว็บจริง หากมีไฟล์เพลงครบแล้วเปลี่ยนแค่ index.html ได้เลย

## การใช้งาน

หลังเที่ยงคืนวันที่ 1 ม.ค. 2027 เวลาไทย เปิดของขวัญและตกลงตามสัญญาเมื่อพร้อม ระบบใช้เวลาเซิร์ฟเวอร์เมื่อได้รับคำขอครั้งแรกที่บันทึกสำเร็จ ไม่เก็บชื่อหรือลายเซ็นใน D1 ไม่ดึงเวลาเก่าจาก localStorage
เครื่องอื่นเข้าลิงก์เว็บปกติ กดเปิดของขวัญ แล้วเลือก “ดูเวลาของเรา” ถ้ารออยู่หน้านั้นแล้วปุ่มจะปรากฏภายในประมาณ 15 วินาทีเมื่อออนไลน์
ถ้ากดตอนออฟไลน์และคำขอไม่ถึงเซิร์ฟเวอร์ ให้กดใหม่เมื่อออนไลน์ ระบบจะไม่ย้อนเวลาไปตอนที่ออฟไลน์
test.html ใช้ลองข้ามปีใหม่ในเครื่องเท่านั้น ไม่บันทึกลง D1
