# sea_3D

Sa bàn cát và nước, WebGL2 thuần, không cần bước build.

## Chạy
- Mở `index.html` bằng trình duyệt, hoặc `python3 -m http.server` rồi vào http://localhost:8000.
- Đẩy lên nhánh `main` thì GitHub Actions tự deploy.
[preview here](https://dh74-game.github.io/Water_3D/)

## Cấu trúc (Feature-Sliced Design)
| Thư mục | Nội dung |
|---|---|
| `src/app` | khởi động, style nền |
| `src/pages/sandbox` | vòng lặp khung hình |
| `src/widgets` | bảng điều khiển, thanh công cụ |
| `src/features` | cọ, camera, lặn, lái thuyền |
| `src/entities` | nước, địa hình, thuyền, cá, rong, phao, lâu đài, trời |
| `src/shared` | WebGL, toán, GLSL chung, `ui` (atoms, molecules, organisms), bộ giải nước |

## Quy ước
Các file JS là script thường, dùng chung phạm vi toàn cục, nạp theo thứ tự trong `index.html`.
Thêm file mới thì thêm thẻ `<script>` sau các file nó cần. Đây là FSD về cách chia thư mục,
chưa phải module cô lập với `import`/`export`.

## Dùng lại cho dự án khác
- **Mô phỏng nước:** chép `src/shared/lib/water-solver/`, xem README trong đó.
- **Hình ảnh nước:** `src/entities/water/` cùng `src/shared/shaders/`. Phần này còn phụ thuộc cá, vật nổi,
  rong và đèn qua biến shader, cần gỡ bớt khi mang đi.
