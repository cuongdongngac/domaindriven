---
title: "A Final Look"
description: "Nhìn lại lần cuối"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tinh chỉnh hiệu năng</span><span class=\"nav-en\">Performance Tuning</span></span>"
  link: "/ch07/performance-tuning"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phần III: Tái cấu trúc hướng tới hiểu biết sâu hơn</span><span class=\"nav-en\">Part III: Refactoring Toward Deeper Insight</span></span>"
  link: "/ch08/part-3-intro"
---

<BiHeading anchor="a-final-look" en="A Final Look" vi="Nhìn lại lần cuối" />

<Parallel>
<template #en>

That's it. This integration could have turned our simple, conceptually consistent design into a tangled mess, but now, using an ANTICORRUPTION LAYER, a SERVICE, and some ENTERPRISE SEGMENTS, we have integrated the functionality of the Sales Management System into our booking system cleanly, enriching the domain.

</template>
<template #vi>

Đây là phần kết. Sự tích hợp này đáng lẽ có thể biến thiết kế đơn giản, nhất quán về mặt khái niệm của chúng ta thành một mớ hỗn độn, nhưng giờ đây, bằng cách dùng một lớp chống ăn mòn (ANTICORRUPTION LAYER), một service (SERVICE) và một số ENTERPRISE SEGMENT, chúng ta đã tích hợp chức năng của Sales Management System vào hệ thống đặt chỗ của mình một cách gọn gàng, làm phong phú thêm domain.

</template>
</Parallel>

<Parallel>
<template #en>

A final design question: Why not give Cargo the responsibility of deriving the Enterprise Segment? At first glance it seems elegant, if all the data the derivation is based on is in the Cargo, to make it a derived attribute of Cargo. Unfortunately, it is not that simple. Enterprise Segments are defined arbitrarily to divide along lines useful for business strategy. The same ENTITIES could be segmented differently for different purposes. We are deriving the segment for a particular Cargo for booking allocation purposes, but it could have a completely different Enterprise Segment for tax accounting purposes. Even the allocation Enterprise Segment could change if the Sales Management System is reconfigured because of a new sales strategy. So the Cargo would have to know about the Allocation Checker, which is well outside its conceptual responsibility, and it would be laden with methods for deriving specific types of Enterprise Segment. Therefore, the responsibility for deriving this value lies properly with the object that knows the rules for segmentation, rather than the object that has the data to which those rules apply. Those rules could be split out into a separate "Strategy" object, which could be passed to a Cargo to allow it to derive an Enterprise Segment. That solution seems to go beyond the requirements we have here, but it would be an option for a later design and shouldn't be a very disruptive change.

</template>
<template #vi>

Một câu hỏi thiết kế cuối: Tại sao không giao cho Cargo trách nhiệm dẫn xuất Enterprise Segment? Thoạt nhìn có vẻ gọn gàng, nếu tất cả dữ liệu làm cơ sở dẫn xuất đều nằm trong Cargo, thì biến nó thành thuộc tính dẫn xuất của Cargo. Nhưng thực ra không đơn giản như vậy. Enterprise Segment được định nghĩa tùy ý để phân chia theo các ranh giới hữu ích cho chiến lược nghiệp vụ. Cùng các entity có thể được phân đoạn khác nhau cho các mục đích khác nhau. Chúng ta đang dẫn xuất segment cho một Cargo cụ thể phục vụ mục đích phân bổ đặt chỗ, nhưng nó có thể có Enterprise Segment hoàn toàn khác cho mục đích kế toán thuế. Ngay cả Enterprise Segment phân bổ cũng có thể thay đổi nếu Sales Management System được cấu hình lại do chiến lược bán hàng mới. Vì vậy Cargo sẽ phải biết về Allocation Checker — điều đó nằm ngoài trách nhiệm khái niệm của nó — và sẽ bị chất đầy các phương thức dẫn xuất các loại Enterprise Segment cụ thể. Do đó, trách nhiệm dẫn xuất giá trị này nằm ở đối tượng biết quy tắc phân đoạn, chứ không phải đối tượng có dữ liệu mà các quy tắc đó áp dụng. Những quy tắc đó có thể được tách ra thành một đối tượng "Strategy" riêng, có thể được truyền cho Cargo để nó dẫn xuất Enterprise Segment. Giải pháp đó có vẻ vượt quá yêu cầu chúng ta có ở đây, nhưng sẽ là một lựa chọn cho thiết kế sau này và không nên là một thay đổi quá gây rối.

</template>
</Parallel>
