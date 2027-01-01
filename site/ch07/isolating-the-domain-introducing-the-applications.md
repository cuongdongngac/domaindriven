---
title: "Isolating the Domain: Introducing the Applications"
description: "Cô lập tầng miền: giới thiệu các application"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Giới thiệu hệ thống vận tải container</span><span class=\"nav-en\">Introducing the Cargo Shipping System</span></span>"
  link: "/ch07/introducing-the-cargo-shipping-system"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân biệt Entity và Value Object</span><span class=\"nav-en\">Distinguishing ENTITIES and VALUE OBJECTS</span></span>"
  link: "/ch07/distinguishing-entities-and-value-objects"
---

<BiHeading anchor="isolating-the-domain-introducing-the-applications" en="Isolating the Domain: Introducing the Applications" vi="Cô lập tầng miền: giới thiệu các application" />

<Parallel>
<template #en>

To prevent domain responsibilities from being mixed with those of other parts of the system, let's apply LAYERED ARCHITECTURE to mark off a domain layer.

</template>
<template #vi>

Để ngăn các trách nhiệm domain bị trộn lẫn với các phần khác của hệ thống, hãy áp dụng kiến trúc phân tầng (LAYERED ARCHITECTURE) để phân tách rõ một tầng domain.

</template>
</Parallel>

<Parallel>
<template #en>

Without going into deep analysis, we can identify three user-level application functions, which we can assign to three application layer classes.

</template>
<template #vi>

Không cần phân tích sâu, chúng ta có thể xác định ba chức năng ứng dụng ở mức người dùng, có thể gán cho ba lớp trong tầng application.

</template>
</Parallel>

<Parallel>
<template #en>

1. A Tracking Query that can access past and present handling of a particular Cargo
2. A Booking Application that allows a new Cargo to be registered and prepares the system for it
3. An Incident Logging Application that can record each handling of the Cargo (providing the information that is found by the Tracking Query)

</template>
<template #vi>

1. Tracking Query — truy cập lịch sử và trạng thái xử lý hiện tại của một Cargo cụ thể
2. Booking Application — cho phép đăng ký một Cargo mới và chuẩn bị hệ thống để tiếp nhận nó
3. Incident Logging Application — ghi lại từng lần xử lý Cargo (cung cấp thông tin mà Tracking Query tìm kiếm)

</template>
</Parallel>

<Parallel>
<template #en>

These application classes are coordinators. They should not work out the answers to the questions they ask. That is the domain layer's job.

</template>
<template #vi>

Các lớp application này đóng vai trò điều phối. Chúng không tự giải quyết các câu hỏi mà chúng đặt ra — đó là công việc của tầng domain.

</template>
</Parallel>
