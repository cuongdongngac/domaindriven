---
title: "Performance Tuning"
description: "Tinh chỉnh hiệu năng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Làm sâu mô hình: phân khúc nghiệp vụ</span><span class=\"nav-en\">Enhancing the Model: Segmenting the Business</span></span>"
  link: "/ch07/enhancing-the-model-segmenting-the-business"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nhìn lại lần cuối</span><span class=\"nav-en\">A Final Look</span></span>"
  link: "/ch07/a-final-look"
---

<BiHeading anchor="performance-tuning" en="Performance Tuning" vi="Tinh chỉnh hiệu năng" />

<Parallel>
<template #en>

Although the Allocation Checker's interface is the only part that concerns the rest of the domain design, its internal implementation can present opportunities to solve performance problems, if they arise. For example, if the Sales Management System is running on another server, perhaps at another location, the communications overhead could be significant, and there are two message exchanges for each allocation check. There is no alternative to the second message, which invokes the Sales Management System to answer the basic question of whether a certain cargo should be accepted. But the first message, which derives the Enterprise Segment for a cargo, is based on relatively static data and behavior compared to the allocation decisions themselves. One design option would be to cache this information so that it could be relocated on the server with the Allocation Checker, reducing messaging overhead by half. There is a price for this flexibility. The design is more complicated and the duplicated data must now be kept up to date somehow. But when performance is critical in a distributed system, flexible deployment can be an important design goal.

</template>
<template #vi>

Mặc dù giao diện của Allocation Checker là phần duy nhất liên quan đến phần còn lại của thiết kế domain, nhưng cài đặt nội bộ của nó có thể cung cấp cơ hội giải quyết các vấn đề hiệu năng nếu chúng phát sinh. Ví dụ, nếu Sales Management System đang chạy trên một máy chủ khác, có thể ở một vị trí khác, chi phí giao tiếp có thể đáng kể, và có hai lần trao đổi thông điệp cho mỗi lần kiểm tra phân bổ. Không có lựa chọn thay thế cho thông điệp thứ hai, vốn gọi Sales Management System để trả lời câu hỏi cơ bản về việc một lô hàng có nên được chấp nhận hay không. Nhưng thông điệp đầu tiên, dẫn xuất Enterprise Segment cho một lô hàng, dựa trên dữ liệu và hành vi tương đối tĩnh so với chính các quyết định phân bổ. Một tùy chọn thiết kế là cache thông tin này để nó có thể được đặt trên cùng máy chủ với Allocation Checker, giảm chi phí trao đổi thông điệp đi một nửa. Sự linh hoạt này có giá của nó. Thiết kế phức tạp hơn và dữ liệu được nhân bản phải được cập nhật theo cách nào đó. Nhưng khi hiệu năng là yếu tố quan trọng trong một hệ thống phân tán, triển khai linh hoạt có thể là một mục tiêu thiết kế quan trọng.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 7.11 Domain responsibilities shifted from Booking Application to Allocation Checker

</template>
<template #vi>

Hình 7.11 Các trách nhiệm domain được chuyển từ Booking Application sang Allocation Checker

</template>
</Parallel>
