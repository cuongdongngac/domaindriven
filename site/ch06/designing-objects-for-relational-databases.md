---
title: "Designing Objects for Relational Databases"
description: "Thiết kế đối tượng cho CSDL quan hệ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Repository — kho truy xuất đối tượng</span><span class=\"nav-en\">REPOSITORIES</span></span>"
  link: "/ch06/repositories"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 7: Sử dụng ngôn ngữ miền: một ví dụ mở rộng</span><span class=\"nav-en\">Chapter 7: Using the Language: An Extended Example</span></span>"
  link: "/ch07/chapter-intro"
---

<BiHeading anchor="designing-objects-for-relational-databases" en="Designing Objects for Relational Databases" vi="Thiết kế đối tượng cho CSDL quan hệ" />

<Parallel>
<template #en>

The most common nonobject component of primarily object-oriented software systems is the relational database. This reality presents the usual problems of a mixture of paradigms (see Chapter 5). But the database is more intimately related to the object model than are most other components. The database is not just interacting with the objects; it is storing the persistent form of the data that makes up the objects themselves. A good deal has been written about the technical challenges of mapping objects to relational tables and effectively storing and retrieving them. A recent discussion can be found in Fowler 2003. There are reasonably refined tools for creating and managing mappings between the two. Apart from the technical concerns, this mismatch can have a significant impact on the object model.

</template>
<template #vi>

Thành phần không hướng đối tượng phổ biến nhất trong các hệ thống phần mềm chủ yếu hướng đối tượng là cơ sở dữ liệu quan hệ. Thực tế này đặt ra những vấn đề quen thuộc khi pha trộn các paradigm (xem Chương 5). Nhưng cơ sở dữ liệu có quan hệ mật thiết hơn với object model so với hầu hết các thành phần khác. Cơ sở dữ liệu không chỉ tương tác với các đối tượng; nó lưu trữ dạng bền vững của dữ liệu cấu thành chính các đối tượng đó. Đã có rất nhiều tài liệu viết về những thách thức kỹ thuật trong việc ánh xạ đối tượng sang bảng quan hệ và lưu trữ, truy xuất chúng hiệu quả. Một thảo luận gần đây có thể tìm trong Fowler 2003. Có những công cụ khá hoàn thiện để tạo và quản lý ánh xạ giữa hai thế giới. Ngoài những mối quan tâm kỹ thuật, sự không khớp này có thể có tác động đáng kể đến object model.

</template>
</Parallel>

<Parallel>
<template #en>

There are three common cases:

</template>
<template #vi>

Có ba trường hợp phổ biến:

</template>
</Parallel>

<Parallel>
<template #en>

1. The database is primarily a repository for the objects.
2. The database was designed for another system.
3. The database is designed for this system but serves in roles other than object store.

</template>
<template #vi>

1. Cơ sở dữ liệu chủ yếu là kho lưu trữ cho các đối tượng.
2. Cơ sở dữ liệu được thiết kế cho một hệ thống khác.
3. Cơ sở dữ liệu được thiết kế cho hệ thống này nhưng phục vụ các vai trò khác ngoài việc lưu trữ đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

When the database schema is being created specifically as a store for the objects, it is worth accepting some model limitations in order to keep the mapping very simple. Without other demands on schema design, the database can be structured to make aggregate integrity safer and more efficient as updates are made. Technically, the relational table design does not have to reflect the domain model. Mapping tools are sophisticated enough to bridge significant differences. The trouble is, multiple overlapping models are just too complicated. Many of the same arguments presented for MODEL-DRIVEN DESIGN-avoiding separate analysis and design models-apply to this mismatch. This does entail some sacrifice in the richness of the object model, and sometimes compromises have to be made in the database design (such as selective denormalization), but to do otherwise is to risk losing the tight coupling of model and implementation. This approach doesn't require a simplistic one-object/one-table mapping. Depending on the power of the mapping tool, some aggregation or composition of objects may be possible. But it is crucial that the mappings be transparent, easily understandable by inspecting the code or reading entries in the mapping tool.

</template>
<template #vi>

Khi schema cơ sở dữ liệu được tạo ra đặc biệt như một kho lưu trữ cho các đối tượng, việc chấp nhận một số giới hạn của model để giữ cho ánh xạ thật đơn giản là xứng đáng. Nếu không có những yêu cầu khác đối với thiết kế schema, cơ sở dữ liệu có thể được cấu trúc để đảm bảo tính toàn vẹn của aggregate an toàn hơn và hiệu quả hơn khi cập nhật. Về mặt kỹ thuật, thiết kế bảng quan hệ không nhất thiết phải phản ánh domain model. Các công cụ ánh xạ đủ tinh vi để bắc cầu qua những khác biệt đáng kể. Vấn đề là, nhiều model chồng chéo nhau quá phức tạp. Nhiều lập luận tương tự được trình bày cho thiết kế hướng mô hình — tránh tách riêng model phân tích và model thiết kế — đều áp dụng cho sự không khớp này. Điều này đòi hỏi một số hy sinh về sự phong phú của object model, và đôi khi phải có những thỏa hiệp trong thiết kế cơ sở dữ liệu (chẳng hạn như phi chuẩn hóa có chọn lọc), nhưng làm khác đi thì có nguy cơ mất đi sự gắn kết chặt chẽ giữa model và phần triển khai. Cách tiếp cận này không đòi hỏi ánh xạ đơn giản một đối tượng/một bảng. Tùy thuộc vào sức mạnh của công cụ ánh xạ, một số tổng hợp hoặc hợp thành đối tượng có thể thực hiện được. Nhưng điều quan trọng là các ánh xạ phải minh bạch, dễ hiểu khi kiểm tra code hoặc đọc các mục trong công cụ ánh xạ.

</template>
</Parallel>

<Parallel>
<template #en>

- When the database is being viewed as an object store, don't let the data model and the object model diverge far, regardless of the powers of the mapping tools. Sacrifice some richness of object relationships to keep close to the relational model. Compromise some formal relational standards, such as normalization, if it helps simplify the object mapping.
- Processes outside the object system should not access such an object store. They could violate the invariants enforced by the objects. Also, their access will lock in the data model so that it is hard to change when the objects are refactored.

</template>
<template #vi>

- Khi cơ sở dữ liệu được xem như kho lưu trữ đối tượng, đừng để data model và object model phân kỳ quá xa nhau, bất kể sức mạnh của các công cụ ánh xạ. Hy sinh một phần sự phong phú của các quan hệ đối tượng để bám sát model quan hệ. Thỏa hiệp một số tiêu chuẩn quan hệ hình thức, chẳng hạn như chuẩn hóa, nếu điều đó giúp đơn giản hóa việc ánh xạ đối tượng.
- Các tiến trình bên ngoài hệ thống đối tượng không nên truy cập kho lưu trữ đối tượng như vậy. Chúng có thể vi phạm các *bất biến* được thực thi bởi các đối tượng. Ngoài ra, việc truy cập của chúng sẽ khóa cứng data model, khiến việc thay đổi trở nên khó khăn khi các đối tượng được tái cấu trúc.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, there are many cases in which the data comes from a legacy or external system that was never intended as a store of objects. In this situation, there are, in reality, two domain models coexisting in the same system. Chapter 14, "Maintaining Model Integrity," deals with this issue in depth. It may make sense to conform to the model implicit in the other system, or it may be better to make the model completely distinct.

</template>
<template #vi>

Mặt khác, có nhiều trường hợp dữ liệu đến từ một hệ thống legacy hoặc hệ thống ngoài chưa bao giờ được dự định là kho lưu trữ đối tượng. Trong tình huống này, trên thực tế có hai domain model cùng tồn tại trong cùng một hệ thống. Chương 14, "Giữ gìn tính nguyên vẹn của mô hình", xử lý vấn đề này chuyên sâu. Có thể hợp lý khi tuân thủ model ngầm định trong hệ thống kia, hoặc có thể tốt hơn là làm cho model hoàn toàn tách biệt.

</template>
</Parallel>

<Parallel>
<template #en>

Another reason for exceptions is performance. Quirky design changes may have to be introduced to solve execution speed problems.

</template>
<template #vi>

Một lý do khác để có ngoại lệ là hiệu năng. Có thể phải đưa vào những thay đổi thiết kế bất thường để giải quyết các vấn đề về tốc độ thực thi.

</template>
</Parallel>

<Parallel>
<template #en>

But for the important common case of a relational database acting as the persistent form of an object-oriented domain, simple directness is best. A table row should contain an object, perhaps along with subsidiaries in an AGGREGATE. A foreign key in the table should translate to a reference to another ENTITY object. The necessity of sometimes deviating from this simple directness should not lead to total abandonment of the principle of simple mappings.

</template>
<template #vi>

Nhưng với trường hợp phổ biến quan trọng là cơ sở dữ liệu quan hệ đóng vai trò dạng bền vững của một domain hướng đối tượng, sự trực tiếp đơn giản là tốt nhất. Một hàng bảng nên chứa một đối tượng, có thể cùng với các đối tượng con trong một AGGREGATE. Một foreign key trong bảng nên được dịch thành tham chiếu đến một đối tượng ENTITY khác. Việc đôi khi phải chệch khỏi sự trực tiếp đơn giản này không nên dẫn đến việc từ bỏ hoàn toàn nguyên tắc ánh xạ đơn giản.

</template>
</Parallel>

<Parallel>
<template #en>

The UBIQUITOUS LANGUAGE can help tie the object and relational components together to a single model. The names and associations of elements in the objects should correspond meticulously to those of the relational tables. Although the power of some mapping tools may make this seem unnecessary, subtle differences in relationships will cause a lot of confusion.

</template>
<template #vi>

Ngôn ngữ phổ quát (ubiquitous language) có thể giúp gắn kết các thành phần đối tượng và quan hệ vào một model duy nhất. Tên và liên kết của các phần tử trong đối tượng nên tương ứng chính xác với những tên và liên kết trong các bảng quan hệ. Mặc dù sức mạnh của một số công cụ ánh xạ có thể khiến điều này có vẻ không cần thiết, nhưng những khác biệt tinh tế trong các mối quan hệ sẽ gây ra rất nhiều nhầm lẫn.

</template>
</Parallel>

<Parallel>
<template #en>

The tradition of refactoring that has increasingly taken hold in the object world has not really affected relational database design much. What's more, serious data migration issues discourage frequent change. This may create a drag on the refactoring of the object model, but if the object model and the database model start to diverge, transparency can be lost quickly.

</template>
<template #vi>

Truyền thống tái cấu trúc ngày càng được thực hành rộng rãi trong thế giới hướng đối tượng lại không thực sự ảnh hưởng nhiều đến thiết kế cơ sở dữ liệu quan hệ. Hơn nữa, những vấn đề di chuyển dữ liệu nghiêm trọng cản trở việc thay đổi thường xuyên. Điều này có thể tạo ra lực cản đối với việc tái cấu trúc object model, nhưng nếu object model và database model bắt đầu phân kỳ, tính minh bạch có thể mất đi rất nhanh.

</template>
</Parallel>

<Parallel>
<template #en>

Finally, there are some reasons to go with a schema that is quite distinct from the object model, even when the database is being created specifically for your system. The database may also be used by other software that will not instantiate objects. The database may require little change, even while the behavior of the objects changes or evolves rapidly. Cutting the two loose from each other is a seductive path. It is often taken unintentionally, when the team fails to keep the database current with the model. If the separation is chosen consciously, it can result in a clean database schema-not an awkward one full of compromises conforming to last year's object model.

</template>
<template #vi>

Cuối cùng, có một số lý do để chọn schema khá khác biệt so với object model, ngay cả khi cơ sở dữ liệu được tạo ra dành riêng cho hệ thống của bạn. Cơ sở dữ liệu cũng có thể được dùng bởi phần mềm khác không khởi tạo đối tượng. Cơ sở dữ liệu có thể cần ít thay đổi, ngay cả khi hành vi của các đối tượng thay đổi hoặc phát triển nhanh chóng. Tách rời hai thứ khỏi nhau là một con đường hấp dẫn. Nó thường bị theo không chủ ý, khi nhóm không giữ cho cơ sở dữ liệu theo kịp model. Nếu sự tách biệt được chọn một cách có ý thức, nó có thể tạo ra một database schema gọn gàng — thay vì một schema lộn xộn đầy những thỏa hiệp để tuân thủ object model của năm ngoái.

</template>
</Parallel>

<Parallel>
<template #en>

This page intentionally left blank

</template>
<template #vi>

*(Trang này để trống có chủ ý)*

</template>
</Parallel>

