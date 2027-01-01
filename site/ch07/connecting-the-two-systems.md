---
title: "Connecting the Two Systems"
description: "Kết nối hai hệ thống"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Giới thiệu tính năng mới: kiểm tra phân bổ</span><span class=\"nav-en\">Introducing a New Feature: Allocation Checking</span></span>"
  link: "/ch07/introducing-a-new-feature-allocation-checking"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Làm sâu mô hình: phân khúc nghiệp vụ</span><span class=\"nav-en\">Enhancing the Model: Segmenting the Business</span></span>"
  link: "/ch07/enhancing-the-model-segmenting-the-business"
---

<BiHeading anchor="connecting-the-two-systems" en="Connecting the Two Systems" vi="Kết nối hai hệ thống" />

<Parallel>
<template #en>

The Sales Management Systemwas not written with the same model in mind that we are working with here. If the Booking Application interacts with it directly, our application will have to accommodate the other system's design, which will make it harder to keep a clear MODEL-DRIVEN DESIGN and will confuse the UBIQUITOUS LANGUAGE. Instead, let's create another class whose job it will be to translate between our model and the language of the Sales Management System. It will not be a general translation mechanism. It will expose just the features our application needs, and it will reabstract them in terms of our domain model. This class will act as an ANTICORRUPTION LAYER (discussed in Chapter 14).

</template>
<template #vi>

Sales Management System không được viết với cùng model mà chúng ta đang làm việc ở đây. Nếu Booking Application tương tác trực tiếp với nó, ứng dụng của chúng ta sẽ phải thích nghi với thiết kế của hệ thống kia, điều đó sẽ khiến khó duy trì một thiết kế hướng mô hình (MODEL-DRIVEN DESIGN) rõ ràng và sẽ làm rối loạn ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE). Thay vào đó, hãy tạo một lớp khác có nhiệm vụ dịch thuật giữa model của chúng ta và ngôn ngữ của Sales Management System. Nó sẽ không phải là một cơ chế dịch thuật chung. Nó chỉ hiển thị các tính năng ứng dụng của chúng ta cần, và tái trừu tượng hóa chúng theo domain model của chúng ta. Lớp này sẽ hoạt động như một lớp chống ăn mòn (ANTICORRUPTION LAYER) (được thảo luận trong Chương 14).

</template>
</Parallel>

<Parallel>
<template #en>

This is an interface to the Sales Management System, so we might first think of calling it something like "Sales Management Interface." But we would be missing an opportunity to use language to recast the problem along lines more useful to us. Instead, let's define a SERVICE for each of the allocation functions we need to get from the other system. We'll implement the SERVICES with a class whose name reflects its responsibility in our system: "Allocation Checker."

</template>
<template #vi>

Đây là giao diện đến Sales Management System, vì vậy ban đầu chúng ta có thể nghĩ đến việc đặt tên nó là gì đó như "Sales Management Interface." Nhưng chúng ta sẽ bỏ lỡ cơ hội dùng ngôn ngữ để tái định hình vấn đề theo hướng hữu ích hơn cho chúng ta. Thay vào đó, hãy định nghĩa một service (SERVICE) cho mỗi chức năng phân bổ mà chúng ta cần lấy từ hệ thống kia. Chúng ta sẽ cài đặt các SERVICE bằng một lớp có tên phản ánh trách nhiệm của nó trong hệ thống của chúng ta: "Allocation Checker."

</template>
</Parallel>

<Parallel>
<template #en>

If some other integration is needed (for example, using the Sales Management System's customer database instead of our own Customer REPOSITORY), another translator can be created with SERVICES fulfilling that responsibility. It might still be useful to have a lower level class like Sales Management System Interface to handle the machinery of talking to the other program, but it wouldn't be responsible for translation. Also, it would be hidden behind the Allocation Checker, so it wouldn't show up in the domain design.

</template>
<template #vi>

Nếu cần tích hợp khác (ví dụ, dùng cơ sở dữ liệu khách hàng của Sales Management System thay vì Customer REPOSITORY riêng của chúng ta), có thể tạo thêm một bộ dịch thuật khác với các SERVICE thực hiện trách nhiệm đó. Có thể vẫn hữu ích khi có một lớp cấp thấp hơn như Sales Management System Interface để xử lý cơ chế giao tiếp với chương trình kia, nhưng nó sẽ không chịu trách nhiệm dịch thuật. Ngoài ra, nó sẽ bị ẩn sau Allocation Checker, vì vậy sẽ không xuất hiện trong thiết kế domain.

</template>
</Parallel>
