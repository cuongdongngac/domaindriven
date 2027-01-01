---
title: "Walking Through Scenarios"
description: "Đi qua từng kịch bản mẫu"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lựa chọn Repository</span><span class=\"nav-en\">Selecting REPOSITORIES</span></span>"
  link: "/ch07/selecting-repositories"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tạo đối tượng</span><span class=\"nav-en\">Object Creation</span></span>"
  link: "/ch07/object-creation"
---

<BiHeading anchor="walking-through-scenarios" en="Walking Through Scenarios" vi="Đi qua từng kịch bản mẫu" />

<Parallel>
<template #en>

To cross-check all these decisions, we have to constantly step through scenarios to confirm that we can solve application problems effectively.

</template>
<template #vi>

Để kiểm tra chéo tất cả các quyết định này, chúng ta phải liên tục đi qua từng kịch bản để xác nhận rằng chúng ta có thể giải quyết các bài toán ứng dụng một cách hiệu quả.

</template>
</Parallel>

<BiHeading anchor="walking-through-scenarios-s1" en="Sample Application Feature: Changing the Destination of a Cargo" vi="Sample Application Feature: Changing the Destination of a Cargo" />

<Parallel>
<template #en>

Occasionally a Customer calls up and says, "Oh no! We said to send our cargo to Hackensack, but we really need it in Hoboken." We are here to serve, so the system is required to provide for this change.

</template>
<template #vi>

Thỉnh thoảng một Customer gọi điện và nói: "Ôi không! Chúng tôi đã yêu cầu gửi hàng đến Hackensack, nhưng thực ra chúng tôi cần đến Hoboken." Chúng ta có nhiệm vụ phục vụ, vì vậy hệ thống phải hỗ trợ thay đổi này.

</template>
</Parallel>

<Parallel>
<template #en>

Delivery Specification is a VALUE OBJECT, so it would be simplest to just to throw it away and get a new one, then use a setter method on Cargo to replace the old one with the new one.

</template>
<template #vi>

Delivery Specification là một value object (VALUE OBJECT), vì vậy cách đơn giản nhất là bỏ nó đi và lấy một cái mới, rồi dùng phương thức setter trên Cargo để thay thế cái cũ bằng cái mới.

</template>
</Parallel>

<BiHeading anchor="walking-through-scenarios-s2" en="Sample Application Feature: Repeat Business" vi="Sample Application Feature: Repeat Business" />

<Parallel>
<template #en>

The users say that repeated bookings from the same Customers tend to be similar, so they want to use old Cargoes as prototypes for new ones. The application will allow them to find a Cargo in the REPOSITORY and then select a command to create a new Cargo based on the selected one. We'll design this using the PROTOTYPE pattern (Gamma et al. 1995).

</template>
<template #vi>

Người dùng cho biết các lần đặt chỗ lặp lại từ cùng một Customer thường có xu hướng tương tự, vì vậy họ muốn dùng các Cargo cũ như khuôn mẫu (prototype) cho các Cargo mới. Ứng dụng sẽ cho phép họ tìm một Cargo trong REPOSITORY rồi chọn lệnh tạo Cargo mới dựa trên Cargo đã chọn. Chúng ta sẽ thiết kế điều này sử dụng pattern PROTOTYPE (Gamma et al. 1995).

</template>
</Parallel>

<Parallel>
<template #en>

Cargo is an ENTITY and is the root of an AGGREGATE. Therefore, it must be copied carefully; we need to consider what should happen to each object or attribute enclosed by its AGGREGATE boundary. Let's go over each one:

</template>
<template #vi>

Cargo là một entity (ENTITY) và là root của một AGGREGATE. Vì vậy, nó phải được sao chép cẩn thận; chúng ta cần xem xét điều gì sẽ xảy ra với từng đối tượng hoặc thuộc tính nằm trong ranh giới AGGREGATE của nó. Hãy xét từng cái:

</template>
</Parallel>

<Parallel>
<template #en>

- Delivery History: We should create a new, empty one, because the history of the old one doesn't apply. This is the usual case with ENTITIES inside the AGGREGATE boundary.
- Customer Roles: We should copy the Map (or other collection) that holds the keyed references to Customers, including the keys, because they are likely to play the same roles in the new shipment. But we have to be careful not to copy the Customer

</template>
<template #vi>

- Delivery History: Nên tạo một cái mới, trống, vì lịch sử của cái cũ không áp dụng. Đây là trường hợp thông thường với các entity nằm trong ranh giới AGGREGATE.
- Customer Roles: Nên sao chép Map (hoặc collection khác) giữ các tham chiếu có khóa đến Customer, kể cả các khóa, vì họ có thể đóng các vai trò tương tự trong lô hàng mới. Nhưng phải cẩn thận không được sao chép các đối tượng Customer

</template>
</Parallel>

<Parallel>
<template #en>

objects themselves. We must end up with references to the same Customer objects as the old Cargo object referenced, because they are ENTITIES outside the AGGREGATE boundary.

</template>
<template #vi>

chính chúng. Chúng ta phải kết thúc với các tham chiếu đến cùng các đối tượng Customer như đối tượng Cargo cũ đã tham chiếu, vì chúng là các entity nằm ngoài ranh giới AGGREGATE.

</template>
</Parallel>

<Parallel>
<template #en>

- Tracking ID: We must provide a new Tracking ID from the same source as we would when creating a new Cargo from scratch.

</template>
<template #vi>

- Tracking ID: Phải cung cấp một Tracking ID mới từ cùng nguồn như khi tạo Cargo mới từ đầu.

</template>
</Parallel>

<Parallel>
<template #en>

Notice that we have copied everything inside the Cargo AGGREGATE boundary, we have made some modifications to the copy, but we have affected nothing outside the AGGREGATE boundary at all.

</template>
<template #vi>

Lưu ý rằng chúng ta đã sao chép mọi thứ bên trong ranh giới AGGREGATE của Cargo, thực hiện một số thay đổi với bản sao, nhưng hoàn toàn không ảnh hưởng đến bất cứ thứ gì bên ngoài ranh giới AGGREGATE.

</template>
</Parallel>
