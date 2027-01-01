---
title: "AGGREGATE Boundaries"
description: "Ranh giới Aggregate"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế quan hệ kết hợp trong miền vận tải</span><span class=\"nav-en\">Designing Associations in the Shipping Domain</span></span>"
  link: "/ch07/designing-associations-in-the-shipping-domain"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lựa chọn Repository</span><span class=\"nav-en\">Selecting REPOSITORIES</span></span>"
  link: "/ch07/selecting-repositories"
---

<BiHeading anchor="aggregate-boundaries" en="AGGREGATE Boundaries" vi="Ranh giới Aggregate" />

<Parallel>
<template #en>

Customer, Location, and Carrier Movement have their own identities and are shared by many Cargoes, so they must be the roots of their own AGGREGATES, which contain their attributes and possibly other objects below the level of detail of this discussion. Cargo is also an obvious AGGREGATE root, but where to draw the boundary takes some thought.

</template>
<template #vi>

Customer, Location và Carrier Movement đều có danh tính riêng và được chia sẻ bởi nhiều Cargo, vì vậy chúng phải là root của các aggregate (AGGREGATE) riêng, chứa các thuộc tính và có thể có các đối tượng khác ở mức chi tiết thấp hơn so với thảo luận này. Cargo cũng rõ ràng là một root của AGGREGATE, nhưng vẽ ranh giới ở đâu đòi hỏi phải suy nghĩ kỹ hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The Cargo AGGREGATE could sweep in everything that would not exist but for the particular Cargo, which would include the Delivery History, the Delivery Specification, and the Handling Events. This fits for Delivery History. No one would look up a Delivery History directly without wanting the Cargo itself. With no need for direct global access, and with an identity that is really just derived from the Cargo, the Delivery History fits nicely inside Cargo's boundary, and it does not need to be a root. The Delivery Specification is a VALUE OBJECT, so there are no complications from including it in the Cargo AGGREGATE.

</template>
<template #vi>

AGGREGATE của Cargo có thể gộp vào mọi thứ không tồn tại nếu không có Cargo cụ thể đó, bao gồm Delivery History, Delivery Specification và các Handling Event. Điều này phù hợp với Delivery History. Không ai tra cứu Delivery History trực tiếp mà không cần chính Cargo. Vì không cần truy cập trực tiếp toàn cục, và danh tính của nó thực chất chỉ là dẫn xuất từ Cargo, Delivery History phù hợp để nằm trong ranh giới của Cargo và không cần phải là root. Delivery Specification là value object (VALUE OBJECT), nên không có vấn đề gì khi đưa nó vào AGGREGATE của Cargo.

</template>
</Parallel>

<Parallel>
<template #en>

The Handling Event is another matter. Previously we have considered two possible database queries that would search for these: one, to find the Handling Events for a Delivery History as a possible alternative to the collection, would be local within the Cargo AGGREGATE; the other would be used to find all the operations to load and prepare for a particular Carrier Movement. In the second case, it seems that the activity of handling the Cargo has some meaning even when considered apart from the Cargo itself. So the Handling Event should be the root of its own AGGREGATE.

</template>
<template #vi>

Handling Event lại là chuyện khác. Trước đây chúng ta đã xem xét hai truy vấn cơ sở dữ liệu có thể tìm kiếm chúng: một truy vấn để tìm Handling Event của một Delivery History như là phương án thay thế cho collection, sẽ nằm cục bộ trong AGGREGATE của Cargo; truy vấn kia dùng để tìm tất cả các thao tác xếp hàng và chuẩn bị cho một Carrier Movement cụ thể. Trong trường hợp thứ hai, có vẻ như hoạt động xử lý Cargo có ý nghĩa nhất định ngay cả khi xét độc lập với chính Cargo. Vì vậy Handling Event nên là root của AGGREGATE riêng của nó.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 7.3 AGGREGATE boundaries

</template>
<template #vi>

Hình 7.3 Ranh giới AGGREGATE

</template>
</Parallel>

<Parallel>
<template #en>

imposed on the model. (Note: An ENTITY outside a drawn boundary is implied to be the root of its own AGGREGATE.)

</template>
<template #vi>

áp đặt lên model. (Lưu ý: Một entity nằm ngoài ranh giới được vẽ được ngầm hiểu là root của AGGREGATE riêng của nó.)

</template>
</Parallel>

<figure id="fig-7-4" data-figs="7.4">
  <img src="/figs/ch07/fig-7-4.png" alt="Fig. 7.4" />
  <figcaption><strong>Fig. 7.4</strong> REPOSITORIES give access to selected AGGREGATE roots.<br><strong>Hình 7.4</strong> REPOSITORY cung cấp quyền truy cập vào các root AGGREGATE được chọn.</figcaption>
</figure>
