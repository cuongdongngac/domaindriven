---
title: "Relationships Between BOUNDED CONTEXTS"
description: "Quan hệ giữa các Bounded Context"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bản đồ Context</span><span class=\"nav-en\">CONTEXT MAP</span></span>"
  link: "/ch14/context-map"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Shared Kernel — nhân chia sẻ</span><span class=\"nav-en\">SHARED KERNEL</span></span>"
  link: "/ch14/shared-kernel"
---

<BiHeading anchor="relationships-between-bounded-contexts" en="Relationships Between BOUNDED CONTEXTS" vi="Quan hệ giữa các Bounded Context" />

<Parallel>
<template #en>

The following patterns cover a range of strategies for relating two models that can be composed to encompass an entire enterprise. These patterns serve the dual purpose of providing targets for successfully organizing development work, and supplying vocabulary for describing the existing organization.

</template>
<template #vi>

Các mẫu sau đây bao gồm nhiều chiến lược để liên kết hai mô hình có thể được kết hợp để bao quát toàn bộ một doanh nghiệp. Các mẫu này phục vụ mục đích kép: cung cấp mục tiêu để tổ chức thành công công việc phát triển, và cung cấp từ vựng để mô tả cách tổ chức hiện tại.

</template>
</Parallel>

<Parallel>
<template #en>

An existing relationship may, by chance or by design, fall near one of these patterns, in which case you can describe it using that term, variations duly noted. Then, with each small design change, the relationship can be drawn closer to the chosen pattern.

</template>
<template #vi>

Một mối quan hệ hiện có có thể, do tình cờ hay chủ ý, rơi gần một trong các mẫu này, trong trường hợp đó bạn có thể mô tả nó bằng thuật ngữ đó, với những biến thể được ghi chú đầy đủ. Sau đó, với mỗi thay đổi thiết kế nhỏ, mối quan hệ có thể được kéo lại gần với mẫu đã chọn.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, you may find that an existing relationship is muddled or overcomplicated. Some reorganization might be necessary just to make an unambiguous CONTEXT MAP possible. In this situation, or any situation in which you are considering reorganization, these patterns present a range of choices that are favored in different circumstances. Prominent variables include the level of control you have over the other model, the level and type of cooperation between teams, and the degree of integration of features and data.

</template>
<template #vi>

Mặt khác, bạn có thể thấy rằng một mối quan hệ hiện có bị lẫn lộn hoặc quá phức tạp. Một số tổ chức lại có thể cần thiết chỉ để làm cho một CONTEXT MAP rõ ràng trở nên khả thi. Trong tình huống này, hoặc bất kỳ tình huống nào mà bạn đang xem xét tổ chức lại, các mẫu này trình bày một loạt các lựa chọn được ưa chuộng trong các hoàn cảnh khác nhau. Các biến số nổi bật bao gồm mức độ kiểm soát bạn có đối với mô hình kia, mức độ và loại hợp tác giữa các nhóm, và mức độ tích hợp của các tính năng và dữ liệu.

</template>
</Parallel>

<Parallel>
<template #en>

The following set of patterns covers some of the most common and important cases, which should give you a good idea of how to approach other cases. A crack team working closely on a tightly integrated product can deploy a large unified model. The need to serve different user communities or a limitation on the coordination abilities of the team might lead to a SHARED KERNEL or CUSTOMER/SUPPLIER relationships. Sometimes a good hard look at the requirements reveals that integration is not essential and it is best for systems to go their SEPARATE WAYS. And, of course, most projects have to integrate to some degree with legacy and external systems, which can lead to OPEN HOST SERVICES or ANTICORRUPTION LAYERS.

</template>
<template #vi>

Tập hợp mẫu sau đây bao gồm một số trường hợp phổ biến và quan trọng nhất, có thể cho bạn ý tưởng tốt về cách tiếp cận các trường hợp khác. Một nhóm xuất sắc làm việc chặt chẽ trên một sản phẩm được tích hợp chặt chẽ có thể triển khai một model thống nhất lớn. Nhu cầu phục vụ các cộng đồng người dùng khác nhau hoặc hạn chế về khả năng phối hợp của nhóm có thể dẫn đến các mối quan hệ SHARED KERNEL hoặc CUSTOMER/SUPPLIER. Đôi khi một cái nhìn sâu sắc vào các yêu cầu cho thấy rằng tích hợp không thiết yếu và tốt nhất là các hệ thống đi theo SEPARATE WAYS. Và tất nhiên, hầu hết các dự án phải tích hợp ở một mức độ nào đó với các hệ thống kế thừa và bên ngoài, có thể dẫn đến OPEN HOST SERVICES hoặc ANTICORRUPTION LAYER.

</template>
</Parallel>

