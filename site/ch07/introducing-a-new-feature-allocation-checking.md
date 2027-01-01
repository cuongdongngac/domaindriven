---
title: "Introducing a New Feature: Allocation Checking"
description: "Giới thiệu tính năng mới: kiểm tra phân bổ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Module trong mô hình vận tải</span><span class=\"nav-en\">MODULES in the Shipping Model</span></span>"
  link: "/ch07/modules-in-the-shipping-model"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kết nối hai hệ thống</span><span class=\"nav-en\">Connecting the Two Systems</span></span>"
  link: "/ch07/connecting-the-two-systems"
---

<BiHeading anchor="introducing-a-new-feature-allocation-checking" en="Introducing a New Feature: Allocation Checking" vi="Giới thiệu tính năng mới: kiểm tra phân bổ" />

<Parallel>
<template #en>

Up to this point, we've been working off the initial requirements and model. Now the first major new functions are going to be added.

</template>
<template #vi>

Cho đến điểm này, chúng ta đã làm việc dựa trên các yêu cầu và model ban đầu. Bây giờ các chức năng mới lớn đầu tiên sẽ được thêm vào.

</template>
</Parallel>

<Parallel>
<template #en>

The sales division of the imaginary shipping company uses other software to manage client relationships, sales projections, and so forth. One feature supports yield management by allowing the firm to allocate how much cargo of specific types they will attempt to book based on the type of goods, the origin and destination, or any other factor they may choose that can be entered as a category name. These constitute goals of how much will be sold of each type, so that more profitable types of business will not be crowded out by less profitable cargoes, while at the same time avoiding underbooking (not fully utilizing their shipping capacity) or excessive overbooking (resulting in bumping cargo so often that it hurts customer relationships).

</template>
<template #vi>

Bộ phận kinh doanh của công ty vận tải giả định này sử dụng phần mềm khác để quản lý quan hệ khách hàng, dự báo doanh số, v.v. Một tính năng hỗ trợ quản lý năng suất bằng cách cho phép công ty phân bổ khối lượng hàng hóa theo từng loại cụ thể mà họ sẽ cố gắng đặt chỗ, dựa trên loại hàng, điểm xuất phát và điểm đến, hoặc bất kỳ yếu tố nào khác có thể nhập dưới dạng tên danh mục. Những điều này tạo thành mục tiêu về khối lượng sẽ bán của mỗi loại, để các loại nghiệp vụ có lợi nhuận cao hơn không bị lấn át bởi các hàng hóa ít lợi nhuận hơn, đồng thời tránh đặt thiếu chỗ (không tận dụng hết năng lực vận chuyển) hoặc đặt quá mức (dẫn đến việc từ chối hàng quá thường xuyên đến mức ảnh hưởng quan hệ khách hàng).

</template>
</Parallel>

<Parallel>
<template #en>

Figure 7.8 MODULES based on broad domain concepts

</template>
<template #vi>

Hình 7.8 Các MODULE dựa trên các khái niệm domain rộng

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="7.9">Figure 7.9</FigRef> Our Booking Application must use information from the Sales Management System and from our own domain REPOSITORIES.

</template>
<template #vi>

<FigRef figs="7.9">Hình 7.9</FigRef> Booking Application của chúng ta phải dùng thông tin từ Sales Management System và từ các REPOSITORY domain riêng của chúng ta.

</template>
</Parallel>

<Parallel>
<template #en>

Now they want this feature to be integrated with the booking system. When a booking comes in, they want it checked against these allocations to see if it should be accepted.

</template>
<template #vi>

Bây giờ họ muốn tích hợp tính năng này với hệ thống đặt chỗ. Khi có một lần đặt chỗ đến, họ muốn nó được kiểm tra so với các phân bổ này để xem có nên chấp nhận hay không.

</template>
</Parallel>

<Parallel>
<template #en>

The information needed resides in two places, which will have to be queried by the Booking Application so that it can either accept or reject the requested booking. A sketch of the general information flows looks something like this.

</template>
<template #vi>

Thông tin cần thiết nằm ở hai nơi, và Booking Application sẽ phải truy vấn cả hai để có thể chấp nhận hoặc từ chối yêu cầu đặt chỗ. Phác thảo luồng thông tin tổng quát trông như sau.

</template>
</Parallel>

<figure id="fig-7-9" data-figs="7.9">
  <img src="/figs/ch07/fig-7-9.png" alt="Fig. 7.9" />
  <figcaption><strong>Fig. 7.9</strong> Our Booking Application must use information from the Sales Management System and from our own domain REPOSITORIES.<br><strong>Hình 7.9</strong> Booking Application phải dùng thông tin từ Sales Management System và từ các REPOSITORY domain riêng.</figcaption>
</figure>
