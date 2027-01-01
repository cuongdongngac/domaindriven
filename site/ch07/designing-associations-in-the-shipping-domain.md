---
title: "Designing Associations in the Shipping Domain"
description: "Thiết kế quan hệ kết hợp trong miền vận tải"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phân biệt Entity và Value Object</span><span class=\"nav-en\">Distinguishing ENTITIES and VALUE OBJECTS</span></span>"
  link: "/ch07/distinguishing-entities-and-value-objects"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ranh giới Aggregate</span><span class=\"nav-en\">AGGREGATE Boundaries</span></span>"
  link: "/ch07/aggregate-boundaries"
---

<BiHeading anchor="designing-associations-in-the-shipping-domain" en="Designing Associations in the Shipping Domain" vi="Thiết kế quan hệ kết hợp trong miền vận tải" />

<Parallel>
<template #en>

None of the associations in the original diagram specified a traversal direction, but bidirectional associations are problematic in a design. Also, traversal direction often captures insight into the domain, deepening the model itself.

</template>
<template #vi>

Không có quan hệ kết hợp nào trong sơ đồ ban đầu xác định hướng duyệt, nhưng quan hệ hai chiều thường gây vấn đề trong thiết kế. Hơn nữa, hướng duyệt thường nắm bắt được hiểu biết về domain, từ đó làm sâu sắc thêm chính model.

</template>
</Parallel>

<Parallel>
<template #en>

If the Customer has a direct reference to every Cargo it has shipped, it will become cumbersome for long-term, repeat Customers. Also, the concept of a Customer is not specific to Cargo. In a large system, the Customer may have roles to play with many objects. Best to keep it free of such specific responsibilities. If we need the ability to find Cargoes by Customer, this can be done through a database query. We'll return to this issue later in this chapter, in the section on REPOSITORIES.

</template>
<template #vi>

Nếu Customer có tham chiếu trực tiếp đến mọi Cargo mà khách đã gửi, điều này sẽ trở nên cồng kềnh đối với các khách hàng lâu dài hay thường xuyên sử dụng dịch vụ. Hơn nữa, khái niệm Customer không gắn đặc thù với Cargo. Trong một hệ thống lớn, Customer có thể đóng các vai trò với nhiều đối tượng khác. Tốt nhất nên giữ cho nó không phải gánh những trách nhiệm cụ thể như vậy. Nếu cần tìm Cargo theo Customer, có thể thực hiện qua truy vấn cơ sở dữ liệu. Chúng ta sẽ quay lại vấn đề này ở phần sau trong chương, trong mục về REPOSITORY.

</template>
</Parallel>

<Parallel>
<template #en>

If our application were tracking the inventory of ships, traversal fromCarrier Movement to Handling Event would be important. But our business needs to track only the Cargo. Making the association traversable only from Handling Event to Carrier Movement captures that understanding of our business. This also reduces the implementation to a simple object reference, because the direction with multiplicity was disallowed.

</template>
<template #vi>

Nếu ứng dụng của chúng ta theo dõi hàng tồn kho của tàu, việc duyệt từ Carrier Movement sang Handling Event sẽ quan trọng. Nhưng nghiệp vụ của chúng ta chỉ cần theo dõi Cargo. Làm cho quan hệ chỉ duyệt được từ Handling Event sang Carrier Movement nắm bắt được sự hiểu biết đó về nghiệp vụ của chúng ta. Điều này cũng đơn giản hóa cài đặt thành một tham chiếu đối tượng đơn giản, vì hướng có số lượng nhiều đã bị loại bỏ.

</template>
</Parallel>

<Parallel>
<template #en>

The rationale behind the remaining decisions is explained in Figure 7.2, on the next page.

</template>
<template #vi>

Lý do đằng sau các quyết định còn lại được giải thích trong Hình 7.2 ở trang tiếp theo.

</template>
</Parallel>

<Parallel>
<template #en>

There is one circular reference in our model: Cargo knows its Delivery History, which holds a series of Handling Events, which in turn point back to the Cargo. Circular references logically exist in many domains and are sometimes necessary in design as well, but they are tricky to maintain. Implementation choices can help by avoiding holding the same information in two places that must be kept synchronized. In this case, we can make a simple but fragile implementation (in Java) in an initial prototype, by giving Delivery History a List object containing Handling Events. But at some point we'll probably want to drop the collection in favor of a database lookup with Cargo as the key. This discussion will be taken up again when choosing REPOSITORIES. If the query to see the history is relatively infrequent, this should give good performance, simplify maintenance, and reduce the overhead of adding Handling Events. If this query is very frequent, then it is better to go ahead and maintain the direct pointer. These design trade-offs balance simplicity of implementation against performance. The model is the same; it contains the cycle and the bidirectional association.

</template>
<template #vi>

Có một tham chiếu vòng trong model của chúng ta: Cargo biết Delivery History của nó, Delivery History chứa một chuỗi Handling Event, và các Handling Event lại trỏ ngược về Cargo. Tham chiếu vòng tồn tại theo logic trong nhiều domain và đôi khi cũng cần thiết trong thiết kế, nhưng chúng khó duy trì. Các lựa chọn cài đặt có thể giúp ích bằng cách tránh lưu cùng một thông tin ở hai nơi phải đồng bộ. Trong trường hợp này, chúng ta có thể tạo một cài đặt đơn giản nhưng dễ vỡ (trong Java) trong prototype ban đầu, bằng cách cho Delivery History một đối tượng List chứa các Handling Event. Nhưng ở một thời điểm nào đó, chúng ta có thể muốn bỏ collection đi để dùng truy vấn cơ sở dữ liệu với Cargo làm khóa. Thảo luận này sẽ được đề cập lại khi chọn REPOSITORY. Nếu truy vấn xem lịch sử tương đối ít thường xuyên, cách này sẽ cho hiệu suất tốt, đơn giản hóa việc bảo trì, và giảm chi phí khi thêm Handling Event. Nếu truy vấn này rất thường xuyên thì tốt hơn là duy trì con trỏ trực tiếp. Những đánh đổi thiết kế này cân bằng giữa sự đơn giản của cài đặt và hiệu suất. Model vẫn như nhau; nó chứa chu kỳ và quan hệ hai chiều.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch07/misc-025.png" alt="illustration" />
