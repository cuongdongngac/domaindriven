---
title: "AGGREGATES"
description: "Aggregate — khối tổng hợp"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 6: Vòng đời của một đối tượng miền</span><span class=\"nav-en\">Chapter 6: The Life Cycle of a Domain Object</span></span>"
  link: "/ch06/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Factory — nhà máy tạo đối tượng</span><span class=\"nav-en\">FACTORIES</span></span>"
  link: "/ch06/factories"
---

<BiHeading anchor="aggregates" en="AGGREGATES" vi="Aggregate — khối tổng hợp" />

<img class="fig-inline" src="/figs/ch06/misc-018.png" alt="illustration" />

<Parallel>
<template #en>

Minimalist design of associations helps simplify traversal and limit the explosion of relationships somewhat, but most business domains are so interconnected that we still end up tracing long, deep paths through object references. In a way, this tangle reflects the realities of the world, which seldom obliges us with sharp boundaries. It is a problem in a software design.

</template>
<template #vi>

Thiết kế tối giản các liên kết giúp đơn giản hóa việc duyệt qua và phần nào hạn chế sự bùng nổ của các mối quan hệ, nhưng hầu hết các domain nghiệp vụ đều có sự kết nối chằng chịt đến mức chúng ta vẫn phải truy vết theo những con đường dài và sâu qua các tham chiếu đối tượng. Theo một cách nào đó, mớ rối rắm này phản ánh thực tế của thế giới, vốn hiếm khi cho chúng ta những ranh giới rõ ràng. Đây là một vấn đề trong thiết kế phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

Say you were deleting a Person object from a database. Along with the person go a name, birth date, and job description. But what about the address? There could be other people at the same address. If you delete the address, those Person objects will have references to a deleted object. If you leave it, you accumulate junk addresses in the database. Automatic garbage collection could eliminate the junk addresses, but that technical fix, even if available in your database system, ignores a basic modeling issue.

</template>
<template #vi>

Giả sử bạn đang xóa một đối tượng Person khỏi cơ sở dữ liệu. Cùng với người đó là tên, ngày sinh và mô tả công việc. Nhưng còn địa chỉ thì sao? Có thể có những người khác ở cùng địa chỉ đó. Nếu bạn xóa địa chỉ, những đối tượng Person đó sẽ có tham chiếu đến một đối tượng đã bị xóa. Nếu để lại, bạn sẽ tích lũy các địa chỉ rác trong cơ sở dữ liệu. Thu gom rác tự động có thể loại bỏ những địa chỉ rác đó, nhưng cách xử lý kỹ thuật này, dù có sẵn trong hệ thống cơ sở dữ liệu của bạn, lại bỏ qua một vấn đề mô hình hóa cơ bản.

</template>
</Parallel>

<Parallel>
<template #en>

Even when considering an isolated transaction, the web of relationships in a typical object model gives no clear limit to the potential effect of a change. It is not practical to refresh every object in the system, just in case there is some dependency.

</template>
<template #vi>

Ngay cả khi xét đến một giao dịch độc lập, mạng lưới các mối quan hệ trong một object model điển hình cũng không cho thấy giới hạn rõ ràng nào về phạm vi ảnh hưởng tiềm tàng của một thay đổi. Việc làm mới mọi đối tượng trong hệ thống chỉ để đề phòng có sự phụ thuộc nào đó là điều không thực tế.

</template>
</Parallel>

<Parallel>
<template #en>

The problem is acute in a system with concurrent access to the same objects by multiple clients. With many users consulting and updating different objects in the system, we have to prevent simultaneous changes to interdependent objects. Getting the scope wrong has serious consequences.

</template>
<template #vi>

Vấn đề trở nên nghiêm trọng hơn trong một hệ thống có nhiều client truy cập đồng thời vào cùng một đối tượng. Khi nhiều người dùng tra cứu và cập nhật các đối tượng khác nhau trong hệ thống, chúng ta phải ngăn chặn các thay đổi đồng thời đối với những đối tượng phụ thuộc lẫn nhau. Xác định sai phạm vi sẽ dẫn đến hậu quả nghiêm trọng.

</template>
</Parallel>

<Parallel>
<template #en>

It is difficult to guarantee the consistency of changes to objects in a model with complex associations. Invariants need to be maintained that apply to closely related groups of objects, not just discrete objects. Yet cautious locking schemes cause multiple users to interfere pointlessly with each other and make a system unusable.

</template>
<template #vi>

Thật khó để đảm bảo tính nhất quán của các thay đổi đối với các đối tượng trong một model có các liên kết phức tạp. Cần phải duy trì các *bất biến* áp dụng cho các nhóm đối tượng có liên quan chặt chẽ, chứ không chỉ cho các đối tượng riêng lẻ. Thế nhưng các cơ chế khóa thận trọng lại khiến nhiều người dùng cản trở nhau một cách vô ích và làm cho hệ thống không thể sử dụng được.

</template>
</Parallel>

<Parallel>
<template #en>

Put another way, how do we know where an object made up of other objects begins and ends? In any system with persistent storage of data, there must be a scope for a transaction that changes data, and a way of maintaining the consistency of the data (that is, maintaining its invariants). Databases allow various locking schemes, and tests can be programmed. But these ad hoc solutions divert attention away from the model, and soon you are back to hacking and hoping.

</template>
<template #vi>

Nói cách khác, làm thế nào chúng ta biết một đối tượng được cấu thành từ các đối tượng khác bắt đầu và kết thúc ở đâu? Trong bất kỳ hệ thống nào có lưu trữ dữ liệu bền vững, phải có một phạm vi cho một giao dịch thay đổi dữ liệu, và một cách để duy trì tính nhất quán của dữ liệu (tức là duy trì các *bất biến* của nó). Các cơ sở dữ liệu cho phép nhiều cơ chế khóa khác nhau, và các bài kiểm tra có thể được lập trình. Nhưng những giải pháp tạm thời này làm phân tán sự chú ý khỏi model, và chẳng bao lâu bạn lại quay về với việc vá víu và hi vọng may mắn.

</template>
</Parallel>

<Parallel>
<template #en>

In fact, finding a balanced solution to these kinds of problems calls for deeper understanding of the domain, this time extending to factors such as the frequency of change between the instances of certain classes. We need to find a model that leaves high-contention points looser and strict invariants tighter.

</template>
<template #vi>

Thực tế, việc tìm ra một giải pháp cân bằng cho những vấn đề như thế này đòi hỏi sự hiểu biết sâu hơn về domain, lần này mở rộng đến các yếu tố như tần suất thay đổi giữa các instance của một số lớp nhất định. Chúng ta cần tìm một model để lại những điểm tranh chấp cao lỏng hơn và các *bất biến* chặt chẽ chặt hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Although this problem surfaces as technical difficulties in database transactions, it is rooted in the model-in its lack of defined boundaries. A solution driven from the model will make the model easier to understand and make the design easier to communicate. As the model is revised, it will guide our changes to the implementation.

</template>
<template #vi>

Mặc dù vấn đề này nổi lên như những khó khăn kỹ thuật trong các giao dịch cơ sở dữ liệu, nhưng căn nguyên của nó nằm ở model — ở chỗ thiếu các ranh giới được xác định rõ ràng. Một giải pháp được dẫn dắt từ model sẽ giúp model dễ hiểu hơn và làm cho thiết kế dễ truyền đạt hơn. Khi model được cải tiến, nó sẽ hướng dẫn các thay đổi của chúng ta trong quá trình triển khai.

</template>
</Parallel>

<Parallel>
<template #en>

Schemes have been developed for defining ownership relationships in the model. The following simple but rigorous system, distilled from those concepts, includes a set of rules for implementing transactions that modify the objects and their owners. 1

</template>
<template #vi>

Các sơ đồ đã được phát triển để xác định các mối quan hệ sở hữu trong model. Hệ thống đơn giản nhưng chặt chẽ sau đây, được chắt lọc từ những khái niệm đó, bao gồm một tập hợp các quy tắc để triển khai các giao dịch nhằm sửa đổi các đối tượng và chủ sở hữu của chúng. 1

</template>
</Parallel>

<Parallel>
<template #en>

First we need an abstraction for encapsulating references within the model. An AGGREGATE is a cluster of associated objects that we treat as a unit for the purpose of data changes. Each AGGREGATE has a root and a boundary. The boundary defines what is inside the AGGREGATE. The root is a single, specific ENTITY contained in the AGGREGATE. The root is the only member of the AGGREGATE that outside objects are allowed to hold references to, although objects within the boundary may hold references to each other. ENTITIES other than the root have local identity, but that identity needs to be distinguishable only within the AGGREGATE, because no outside object can ever see it out of the context of the root ENTITY.

</template>
<template #vi>

Trước tiên chúng ta cần một abstraction để đóng gói các tham chiếu trong model. Một AGGREGATE (khối tổng hợp) là một cụm các đối tượng liên kết mà chúng ta xử lý như một đơn vị cho mục đích thay đổi dữ liệu. Mỗi AGGREGATE có một root và một ranh giới. Ranh giới xác định những gì nằm bên trong AGGREGATE. Root là một ENTITY duy nhất, cụ thể được chứa trong AGGREGATE. Root là thành viên duy nhất của AGGREGATE mà các đối tượng bên ngoài được phép giữ tham chiếu đến, mặc dù các đối tượng trong ranh giới có thể giữ tham chiếu đến nhau. Các ENTITY khác ngoài root có danh tính cục bộ, nhưng danh tính đó chỉ cần phân biệt được trong phạm vi AGGREGATE, bởi vì không có đối tượng nào bên ngoài có thể thấy nó ngoài ngữ cảnh của root ENTITY.

</template>
</Parallel>

<Parallel>
<template #en>

1. David Siegel devised and used this system on projects in the 1990s but has not published it.

</template>
<template #vi>

1. David Siegel đã nghĩ ra và sử dụng hệ thống này trong các dự án vào những năm 1990 nhưng chưa công bố nó.

</template>
</Parallel>

<Parallel>
<template #en>

A model of a car might be used in software for an auto repair shop. The car is an ENTITY with global identity: we want to distinguish that car from all other cars in the world, even very similar ones. We can use the vehicle identification number for this, a unique identifier assigned to each new car. We might want to track the rotation history of the tires through the four wheel positions. We might want to know the mileage and tread wear of each tire. To know which tire is which, the tires must be identified ENTITIES also. But it is very unlikely that we care about the identity of those tires outside of the context of that particular car. If we replace the tires and send the old ones to a recycling plant, either our software will no longer track them at all, or they will become anonymous members of a heap of tires. No one will care about their rotation histories. More to the point, even while they are attached to the car, no one will try to query the system to find a particular tire and then see which car it is on. They will query the database to find a car and then ask it for a transient reference to the tires. Therefore, the car is the root ENTITY of the AGGREGATE whose boundary encloses the tires also. On the other hand, engine blocks have serial numbers engraved on them and are sometimes tracked independently of the car. In some applications, the engine might be the root of its own AGGREGATE.

</template>
<template #vi>

Một model về xe hơi có thể được dùng trong phần mềm cho một xưởng sửa chữa ô tô. Chiếc xe là một ENTITY có danh tính toàn cục: chúng ta muốn phân biệt chiếc xe đó với tất cả các xe khác trên thế giới, kể cả những chiếc rất giống nhau. Chúng ta có thể sử dụng số nhận dạng phương tiện cho mục đích này — một mã định danh duy nhất được gán cho mỗi chiếc xe mới. Chúng ta có thể muốn theo dõi lịch sử đảo lốp qua bốn vị trí bánh xe. Chúng ta có thể muốn biết số ki-lô-mét và mức độ mòn gai của mỗi lốp. Để biết lốp nào là lốp nào, các lốp xe cũng phải là các ENTITY được định danh. Nhưng rất khó có khả năng chúng ta quan tâm đến danh tính của những chiếc lốp đó ngoài ngữ cảnh của chiếc xe cụ thể đó. Nếu chúng ta thay lốp và gửi những chiếc cũ đến nhà máy tái chế, phần mềm của chúng ta sẽ không còn theo dõi chúng nữa, hoặc chúng sẽ trở thành các thành viên vô danh trong một đống lốp xe. Không ai quan tâm đến lịch sử đảo lốp của chúng. Quan trọng hơn, ngay cả khi chúng vẫn gắn trên xe, không ai sẽ cố gắng truy vấn hệ thống để tìm một chiếc lốp cụ thể và sau đó xem nó đang ở trên xe nào. Họ sẽ truy vấn cơ sở dữ liệu để tìm một chiếc xe rồi yêu cầu tham chiếu tạm thời đến các lốp xe. Do đó, chiếc xe là root ENTITY của AGGREGATE mà ranh giới của nó cũng bao gồm cả các lốp. Mặt khác, thân máy có số sê-ri được khắc lên và đôi khi được theo dõi độc lập với xe. Trong một số ứng dụng, động cơ có thể là root của AGGREGATE riêng của nó.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="6.2">Figure 6.2</FigRef> Local versus global identity and object references

</template>
<template #vi>

<FigRef figs="6.2">Hình 6.2</FigRef> Danh tính cục bộ và toàn cục, và các tham chiếu đối tượng

</template>
</Parallel>

<figure id="fig-6-2" data-figs="6.2">
  <img src="/figs/ch06/fig-6-2.png" alt="Fig. 6.2" />
  <figcaption><strong>Fig. 6.2</strong> Local versus global identity and object references<br><strong>Hình 6.2</strong> Danh tính cục bộ và toàn cục, và các tham chiếu đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

Invariants, which are consistency rules that must be maintained whenever data changes, will involve relationships between members of the AGGREGATE. Any rule that spans AGGREGATES will not be expected to be up-to-date at all times. Through event processing, batch processing, or other update mechanisms, other dependencies can be resolved within some specified time. But the invariants applied within an AGGREGATE will be enforced with the completion of each transaction.

</template>
<template #vi>

Các *bất biến* — những quy tắc nhất quán phải được duy trì bất cứ khi nào dữ liệu thay đổi — sẽ liên quan đến các mối quan hệ giữa các thành viên của AGGREGATE. Bất kỳ quy tắc nào trải rộng qua nhiều AGGREGATE sẽ không được kỳ vọng là luôn cập nhật. Thông qua xử lý sự kiện, xử lý theo lô, hoặc các cơ chế cập nhật khác, các phụ thuộc khác có thể được giải quyết trong một khoảng thời gian nhất định. Nhưng các *bất biến* áp dụng trong phạm vi một AGGREGATE sẽ được thực thi khi hoàn thành mỗi giao dịch.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="6.3">Figure 6.3</FigRef> AGGREGATE invariants

</template>
<template #vi>

<FigRef figs="6.3">Hình 6.3</FigRef> Bất biến của AGGREGATE

</template>
</Parallel>

<figure id="fig-6-3" data-figs="6.3">
  <img src="/figs/ch06/fig-6-3.png" alt="Fig. 6.3" />
  <figcaption><strong>Fig. 6.3</strong> AGGREGATE invariants<br><strong>Hình 6.3</strong> Bất biến của AGGREGATE</figcaption>
</figure>

<Parallel>
<template #en>

Now, to translate that conceptual AGGREGATE into the implementation, we need a set of rules to apply to all transactions.

</template>
<template #vi>

Bây giờ, để chuyển AGGREGATE mang tính khái niệm đó thành triển khai thực tế, chúng ta cần một tập hợp các quy tắc áp dụng cho tất cả các giao dịch.

</template>
</Parallel>

<Parallel>
<template #en>

- The root ENTITY has global identity and is ultimately responsible for checking invariants.
- Root ENTITIES have global identity. ENTITIES inside the boundary have local identity, unique only within the AGGREGATE.
- Nothing outside the AGGREGATE boundary can hold a reference to anything inside, except to the root ENTITY. The root ENTITY can hand references to the internal ENTITIES to other objects,

</template>
<template #vi>

- Root ENTITY có danh tính toàn cục và chịu trách nhiệm cuối cùng trong việc kiểm tra các *bất biến*.
- Các root ENTITY có danh tính toàn cục. Các ENTITY bên trong ranh giới có danh tính cục bộ, chỉ duy nhất trong phạm vi AGGREGATE.
- Không có gì bên ngoài ranh giới AGGREGATE có thể giữ tham chiếu đến bất cứ thứ gì bên trong, ngoại trừ đến root ENTITY. Root ENTITY có thể chuyển các tham chiếu đến các ENTITY nội bộ cho các đối tượng khác,

</template>
</Parallel>

<Parallel>
<template #en>

but those objects can use them only transiently, and they may not hold on to the reference. The root may hand a copy of a VALUE OBJECT to another object, and it doesn't matter what happens to it, because it's just a VALUE and no longer will have any association with the AGGREGATE.

</template>
<template #vi>

nhưng những đối tượng đó chỉ có thể sử dụng chúng tạm thời và không được giữ lại tham chiếu. Root có thể chuyển một bản sao của VALUE OBJECT cho một đối tượng khác, và không quan trọng điều gì xảy ra với nó, bởi vì nó chỉ là một VALUE và sẽ không còn liên kết nào với AGGREGATE nữa.

</template>
</Parallel>

<Parallel>
<template #en>

- As a corollary to the previous rule, only AGGREGATE roots can be obtained directly with database queries. All other objects must be found by traversal of associations.
- Objects within the AGGREGATE can hold references to other AGGREGATE roots.
- A delete operation must remove everything within the AGGREGATE boundary at once. (With garbage collection, this is easy. Because there are no outside references to anything but the root, delete the root and everything else will be collected.)
- When a change to any object within the AGGREGATE boundary is committed, all invariants of the whole AGGREGATE must be satisfied.

</template>
<template #vi>

- Như một hệ quả của quy tắc trên, chỉ có root của AGGREGATE mới có thể được lấy trực tiếp bằng các truy vấn cơ sở dữ liệu. Tất cả các đối tượng khác phải được tìm thấy bằng cách duyệt qua các liên kết.
- Các đối tượng trong AGGREGATE có thể giữ tham chiếu đến root của các AGGREGATE khác.
- Thao tác xóa phải xóa tất cả mọi thứ trong ranh giới AGGREGATE cùng một lúc. (Với thu gom rác, điều này rất dễ. Vì không có tham chiếu nào từ bên ngoài đến bất cứ thứ gì ngoài root, hãy xóa root và mọi thứ còn lại sẽ được thu gom.)
- Khi một thay đổi đối với bất kỳ đối tượng nào trong ranh giới AGGREGATE được commit, tất cả các *bất biến* của toàn bộ AGGREGATE phải được thỏa mãn.

</template>
</Parallel>

<Parallel>
<template #en>

Cluster the ENTITIES and VALUE OBJECTS into AGGREGATES and define boundaries around each. Choose one ENTITY to be the root of each AGGREGATE, and control all access to the objects inside the boundary through the root. Allow external objects to hold references to the root only. Transient references to internal members can be passed out for use within a single operation only. Because the root controls access, it cannot be blindsided by changes to the internals. This arrangement makes it practical to enforce all invariants for objects in the AGGREGATE and for the AGGREGATE as a whole in any state change.

</template>
<template #vi>

Nhóm các ENTITY và VALUE OBJECT vào trong các AGGREGATE và xác định ranh giới xung quanh mỗi nhóm. Chọn một ENTITY làm root của mỗi AGGREGATE, và kiểm soát tất cả các truy cập đến các đối tượng bên trong ranh giới thông qua root. Chỉ cho phép các đối tượng bên ngoài giữ tham chiếu đến root. Các tham chiếu tạm thời đến các thành viên nội bộ chỉ có thể được chuyển ra ngoài để sử dụng trong phạm vi một thao tác duy nhất. Vì root kiểm soát quyền truy cập, nó không thể bị bất ngờ bởi các thay đổi đối với các thành phần nội bộ. Cách sắp xếp này giúp cho việc thực thi tất cả các *bất biến* đối với các đối tượng trong AGGREGATE và toàn bộ AGGREGATE trong bất kỳ thay đổi trạng thái nào trở nên khả thi.

</template>
</Parallel>

<Parallel>
<template #en>

It can be very helpful to have a technical framework that allows you to declare AGGREGATES and then automatically carries out the locking scheme and so forth. Without that assistance, the team must have the self-discipline to agree on the AGGREGATES and code consistently with them.

</template>
<template #vi>

Việc có một framework kỹ thuật cho phép bạn khai báo các AGGREGATE và sau đó tự động thực hiện cơ chế khóa và các thứ tương tự sẽ rất hữu ích. Nếu không có sự hỗ trợ đó, nhóm phải có kỷ luật tự giác để thống nhất về các AGGREGATE và viết code nhất quán với chúng.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.4 A model for a purchase order system

</template>
<template #vi>

Hình 6.4 Một model cho hệ thống đơn đặt hàng

</template>
</Parallel>

<BiHeading anchor="aggregates-s1" en="Example" vi="Example" />

<BiHeading anchor="aggregates-s2" en="Purchase Order Integrity" vi="Purchase Order Integrity" />

<Parallel>
<template #en>

Consider the complications possible in a simplified purchase order system.

</template>
<template #vi>

Hãy xem xét những phức tạp có thể xảy ra trong một hệ thống đơn đặt hàng được đơn giản hóa.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch06/misc-019.png" alt="illustration" />

<Parallel>
<template #en>

This diagram presents a pretty conventional view of a purchase order (PO), broken down into line items, with an invariant rule that the sum of the line items can't exceed the limit for the PO as a whole. The existing implementation has three interrelated problems.

</template>
<template #vi>

Sơ đồ này trình bày một góc nhìn khá thông thường về một đơn đặt hàng (PO), được chia nhỏ thành các mục hàng, với một quy tắc *bất biến* rằng tổng các mục hàng không được vượt quá giới hạn cho toàn bộ PO. Triển khai hiện tại có ba vấn đề liên quan với nhau.

</template>
</Parallel>

<Parallel>
<template #en>

1. Invariant enforcement. When a new line item is added, the PO checks the total and marks itself invalid if an item pushes it over the limit. As we'll see, this is not adequate protection.
2. Change management. When the PO is deleted or archived, the line items are taken along, but the model gives no guidance on where to stop following the relationships. There is also confusion about the impact of changing the part price at different times.
3. Sharing the database. Multiple users are creating contention problems in the database.

</template>
<template #vi>

1. Thực thi *bất biến*. Khi một mục hàng mới được thêm vào, PO kiểm tra tổng và tự đánh dấu là không hợp lệ nếu một mục đẩy nó vượt quá giới hạn. Như chúng ta sẽ thấy, đây không phải là biện pháp bảo vệ đầy đủ.
2. Quản lý thay đổi. Khi PO bị xóa hoặc lưu trữ, các mục hàng được đưa theo, nhưng model không có hướng dẫn về điểm dừng khi duyệt theo các mối quan hệ. Ngoài ra còn có sự nhầm lẫn về tác động của việc thay đổi giá part vào các thời điểm khác nhau.
3. Dùng chung cơ sở dữ liệu. Nhiều người dùng đang tạo ra các vấn đề tranh chấp trong cơ sở dữ liệu.

</template>
</Parallel>

<Parallel>
<template #en>

Multiple users will be entering and updating various POs concurrently, and we have to prevent them from messing up each other's work. Let's start with a very simple strategy, in which we lock any object a user begins to edit until that user commits the transaction. So, when George is editing line item 001, Amanda cannot access it. She can edit any other line item on any other PO (including other items in the PO George is working on).

</template>
<template #vi>

Nhiều người dùng sẽ nhập và cập nhật các PO khác nhau đồng thời, và chúng ta phải ngăn họ làm hỏng công việc của nhau. Hãy bắt đầu với một chiến lược rất đơn giản: khóa bất kỳ đối tượng nào mà một người dùng bắt đầu chỉnh sửa cho đến khi người dùng đó commit giao dịch. Vì vậy, khi George đang chỉnh sửa mục hàng 001, Amanda không thể truy cập nó. Cô ấy có thể chỉnh sửa bất kỳ mục hàng nào khác trên bất kỳ PO nào khác (kể cả các mục khác trong PO mà George đang làm việc).

</template>
</Parallel>

<Parallel>
<template #en>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 3                                     | Guitars                               | @ 100.00                              | 300.00                                |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| Total: 700.00                         | Total: 700.00                         | Total: 700.00                         | Total: 700.00                         | Total: 700.00                         |

</template>
<template #vi>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 3                                     | Guitars                               | @ 100.00                              | 300.00                                |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| Total: 700.00                         | Total: 700.00                         | Total: 700.00                         | Total: 700.00                         | Total: 700.00                         |

</template>
</Parallel>

<Parallel>
<template #en>

Objects will be read from the database and instantiated in each user's memory space. There they can be viewed and edited. Database locks will be requested only when an edit begins. So both George and Amanda can work concurrently, as long as they stay away from each other's items. All is well . . . until both George and Amanda start working on separate line items in the same PO.

</template>
<template #vi>

Các đối tượng sẽ được đọc từ cơ sở dữ liệu và khởi tạo trong không gian bộ nhớ của mỗi người dùng. Tại đó chúng có thể được xem và chỉnh sửa. Khóa cơ sở dữ liệu chỉ được yêu cầu khi bắt đầu chỉnh sửa. Vì vậy cả George và Amanda đều có thể làm việc đồng thời, miễn là họ không đụng vào các mục của nhau. Mọi thứ đều ổn... cho đến khi cả George và Amanda bắt đầu làm việc trên các mục hàng riêng biệt trong cùng một PO.

</template>
</Parallel>

<BiHeading anchor="aggregates-s3" en="George adds guitars in his view" vi="George adds guitars in his view" />

<BiHeading anchor="aggregates-s4" en="Amanda adds a trombone in her view" vi="Amanda adds a trombone in her view" />

<Parallel>
<template #en>

|                                      |                                      |                                      |                                      |                                      |
|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|
| PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 |
| Item #                               | Quantity                             | Part                                 | Price                                | Amount                               |
| 001                                  | 5                                    | Guitars                              | @ 100.00                             | 500.00                               |
| 002                                  | 2                                    | Trombones                            | @ 200.00                             | 400.00                               |
| Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        |

</template>
<template #vi>

|                                      |                                      |                                      |                                      |                                      |
|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|
| PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 |
| Item #                               | Quantity                             | Part                                 | Price                                | Amount                               |
| 001                                  | 5                                    | Guitars                              | @ 100.00                             | 500.00                               |
| 002                                  | 2                                    | Trombones                            | @ 200.00                             | 400.00                               |
| Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        |

</template>
</Parallel>

<Parallel>
<template #en>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 3                                     | Guitars                               | @ 100.00                              | 300.00                                |
| 002                                   | 3                                     | Trombones                             | @ 200.00                              | 600.00                                |
| Total: 900.00                         | Total: 900.00                         | Total: 900.00                         | Total: 900.00                         | Total: 900.00                         |

</template>
<template #vi>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 3                                     | Guitars                               | @ 100.00                              | 300.00                                |
| 002                                   | 3                                     | Trombones                             | @ 200.00                              | 600.00                                |
| Total: 900.00                         | Total: 900.00                         | Total: 900.00                         | Total: 900.00                         | Total: 900.00                         |

</template>
</Parallel>

<Parallel>
<template #en>

Everything looks fine to both users and to their software because they ignore changes to other parts of the database that happen during the transaction, and neither locked line item is involved in the other user's change.

</template>
<template #vi>

Mọi thứ trông đều ổn với cả hai người dùng và phần mềm của họ vì chúng bỏ qua các thay đổi đối với các phần khác của cơ sở dữ liệu xảy ra trong suốt giao dịch, và không có mục hàng nào bị khóa liên quan đến thay đổi của người dùng kia.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.6 Simultaneous edits in distinct transactions

</template>
<template #vi>

Hình 6.6 Các chỉnh sửa đồng thời trong các giao dịch khác nhau

</template>
</Parallel>

<Parallel>
<template #en>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 5                                     | Guitars                               | @ 100.00                              | 500.00                                |
| 002                                   | 3                                     | Trombones                             | @ 200.00                              | 600.00                                |
| Total: 1,100.00                       | Total: 1,100.00                       | Total: 1,100.00                       | Total: 1,100.00                       | Total: 1,100.00                       |

</template>
<template #vi>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 5                                     | Guitars                               | @ 100.00                              | 500.00                                |
| 002                                   | 3                                     | Trombones                             | @ 200.00                              | 600.00                                |
| Total: 1,100.00                       | Total: 1,100.00                       | Total: 1,100.00                       | Total: 1,100.00                       | Total: 1,100.00                       |

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.7 The resulting PO violates the approval limit (broken invariant).

</template>
<template #vi>

Hình 6.7 PO kết quả vi phạm giới hạn phê duyệt (bất biến bị phá vỡ).

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.5 The initial condition of the PO stored in the database

</template>
<template #vi>

Hình 6.5 Trạng thái ban đầu của PO lưu trong cơ sở dữ liệu

</template>
</Parallel>

<BiHeading anchor="aggregates-s5" en="George edits his view" vi="George edits his view" />

<Parallel>
<template #en>

After both users have saved their changes, a PO is stored in the database that violates the invariant of the domain model. An important business rule has been broken. And nobody even knows.

</template>
<template #vi>

Sau khi cả hai người dùng đã lưu các thay đổi của mình, một PO được lưu trữ trong cơ sở dữ liệu vi phạm *bất biến* của domain model. Một quy tắc nghiệp vụ quan trọng đã bị phá vỡ. Và không ai hay biết.

</template>
</Parallel>

<Parallel>
<template #en>

Clearly, locking a single line item isn't an adequate safeguard. If instead we had locked an entire PO at a time, the problem would have been prevented.

</template>
<template #vi>

Rõ ràng, khóa một mục hàng đơn lẻ không phải là biện pháp bảo vệ đầy đủ. Nếu thay vào đó chúng ta khóa toàn bộ một PO mỗi lần, vấn đề đã có thể được ngăn chặn.

</template>
</Parallel>

<BiHeading anchor="aggregates-s6" en="Amanda is locked out of PO #0012946" vi="Amanda is locked out of PO #0012946" />

<Parallel>
<template #en>

|                                      |                                      |                                      |                                      |                                      |
|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|
| PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 |
| Item #                               | Quantity                             | Part                                 | Price                                | Amount                               |
| 001                                  | 5                                    | Guitars                              | @ 100.00                             | 500.00                               |
| 002                                  | 2                                    | Trombones                            | @ 200.00                             | 400.00                               |
| Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        |

</template>
<template #vi>

|                                      |                                      |                                      |                                      |                                      |
|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|
| PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 |
| Item #                               | Quantity                             | Part                                 | Price                                | Amount                               |
| 001                                  | 5                                    | Guitars                              | @ 100.00                             | 500.00                               |
| 002                                  | 2                                    | Trombones                            | @ 200.00                             | 400.00                               |
| Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        | Total: 900.00                        |

</template>
</Parallel>

<BiHeading anchor="aggregates-s7" en="George's changes have been committed" vi="George's changes have been committed" />

<BiHeading anchor="aggregates-s8" en="Amanda gets access; George's change shows" vi="Amanda gets access; George's change shows" />

<Parallel>
<template #en>

Figure 6.8 allows the invariant to

</template>
<template #vi>

Hình 6.8 cho phép bất biến được

</template>
</Parallel>

<Parallel>
<template #en>

Locking the entire PO be enforced.

</template>
<template #vi>

Khóa toàn bộ PO được thực thi.

</template>
</Parallel>

<Parallel>
<template #en>

|                                      |                                      |                                      |                                      |                                      |
|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|
| PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 |
| Item #                               | Quantity                             | Part                                 | Price                                | Amount                               |
| 001                                  | 5                                    | Guitars                              | @ 100.00                             | 500.00                               |
| 002                                  | 3                                    | Trombones                            | @ 200.00                             | 600.00                               |
| Total:                               | Total:                               | Total:                               | Total:                               | 1,100.00                             |

</template>
<template #vi>

|                                      |                                      |                                      |                                      |                                      |
|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|--------------------------------------|
| PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 | PO #0012946 Approved Limit: \$1000.00 |
| Item #                               | Quantity                             | Part                                 | Price                                | Amount                               |
| 001                                  | 5                                    | Guitars                              | @ 100.00                             | 500.00                               |
| 002                                  | 3                                    | Trombones                            | @ 200.00                             | 600.00                               |
| Total:                               | Total:                               | Total:                               | Total:                               | 1,100.00                             |

</template>
</Parallel>

<Parallel>
<template #en>

The program will not allow this transaction to be saved until Amanda has resolved the problem, perhaps by raising the limit or by eliminating a guitar. This mechanism prevents the problem, and it may be a fine solution if work is mostly spread widely across many POs. But if multiple people typically work simultaneously on different line items of a large PO, then this locking will get cumbersome.

</template>
<template #vi>

Chương trình sẽ không cho phép giao dịch này được lưu cho đến khi Amanda giải quyết vấn đề, có thể bằng cách tăng giới hạn hoặc bỏ bớt một cây đàn guitar. Cơ chế này ngăn chặn vấn đề, và có thể là một giải pháp tốt nếu công việc phân tán rộng rãi trên nhiều PO. Nhưng nếu nhiều người thường xuyên làm việc đồng thời trên các mục hàng khác nhau của một PO lớn, thì việc khóa này sẽ trở nên cồng kềnh.

</template>
</Parallel>

<Parallel>
<template #en>

Even assuming many small POs, there are other ways to violate the assertion. Consider that "part." If someone changed the price of a trombone while Amanda was adding to her order, wouldn't that violate the invariant too?

</template>
<template #vi>

Ngay cả khi giả định có nhiều PO nhỏ, vẫn có những cách khác để vi phạm điều kiện đó. Hãy xem xét "part" đó. Nếu ai đó thay đổi giá của một cây kèn trombone trong khi Amanda đang thêm vào đơn hàng của mình, điều đó có vi phạm *bất biến* không?

</template>
</Parallel>

<Parallel>
<template #en>

Let's try locking the part in addition to the entire PO. Here's what happens when George, Amanda, and Sam are working on different POs:

</template>
<template #vi>

Hãy thử khóa cả part ngoài việc khóa toàn bộ PO. Đây là những gì xảy ra khi George, Amanda và Sam đang làm việc trên các PO khác nhau:

</template>
</Parallel>

<BiHeading anchor="aggregates-s9" en="George editing PO Guitars and trombones locked" vi="George editing PO Guitars and trombones locked" />

<BiHeading anchor="aggregates-s10" en="Amanda adds trombones; must wait on George Violins locked" vi="Amanda adds trombones; must wait on George Violins locked" />

<Parallel>
<template #en>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 2                                     | Guitars                               | @ 100.00                              | 200.00                                |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| Total: 600.00                         | Total: 600.00                         | Total: 600.00                         | Total: 600.00                         | Total: 600.00                         |

</template>
<template #vi>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 2                                     | Guitars                               | @ 100.00                              | 200.00                                |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| Total: 600.00                         | Total: 600.00                         | Total: 600.00                         | Total: 600.00                         | Total: 600.00                         |

</template>
</Parallel>

<Parallel>
<template #en>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 3                                     | Violins                               | @ 400.00                              | 1,200.00                              |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| Total: 1,600.00                       | Total: 1,600.00                       | Total: 1,600.00                       | Total: 1,600.00                       | Total: 1,600.00                       |

</template>
<template #vi>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 | PO #0012932 Approved Limit: \$1,850.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 3                                     | Violins                               | @ 400.00                              | 1,200.00                              |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| Total: 1,600.00                       | Total: 1,600.00                       | Total: 1,600.00                       | Total: 1,600.00                       | Total: 1,600.00                       |

</template>
</Parallel>

<BiHeading anchor="aggregates-s11" en="Sam adds trombones; must wait on George" vi="Sam adds trombones; must wait on George" />

<Parallel>
<template #en>

|                                        |                                        |                                        |                                        |                                        |
|----------------------------------------|----------------------------------------|----------------------------------------|----------------------------------------|----------------------------------------|
| PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 |
| Item #                                 | Quantity                               | Part                                   | Price                                  | Amount                                 |
| 001                                    | 1                                      | Piano                                  | @1,000.00                              | 1,000.00                               |
| 002                                    | 2                                      | Trombones                              | @ 200.00                               | 400.00                                 |
| Total:                                 | Total:                                 | Total:                                 | Total:                                 | 1,400.00                               |

</template>
<template #vi>

|                                        |                                        |                                        |                                        |                                        |
|----------------------------------------|----------------------------------------|----------------------------------------|----------------------------------------|----------------------------------------|
| PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 | PO #0013003 Approved Limit: \$15,000.00 |
| Item #                                 | Quantity                               | Part                                   | Price                                  | Amount                                 |
| 001                                    | 1                                      | Piano                                  | @1,000.00                              | 1,000.00                               |
| 002                                    | 2                                      | Trombones                              | @ 200.00                               | 400.00                                 |
| Total:                                 | Total:                                 | Total:                                 | Total:                                 | 1,400.00                               |

</template>
</Parallel>

<Parallel>
<template #en>

The inconvenience is mounting, because there is a lot of contention for the instruments (the "parts"). And then:

</template>
<template #vi>

Sự bất tiện đang ngày càng gia tăng, bởi vì có rất nhiều tranh chấp đối với các nhạc cụ (các "part"). Và rồi:

</template>
</Parallel>

<BiHeading anchor="aggregates-s12" en="George adds violins; must wait on Amanda (!)" vi="George adds violins; must wait on Amanda (!)" />

<Parallel>
<template #en>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 2                                     | Guitars                               | @ 100.00                              | 200.00                                |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| 003                                   | 1                                     | Violins                               | @ 400.00                              | 400.00                                |
| Total:                                | Total:                                | Total:                                | Total:                                | 1,000.00                              |

</template>
<template #vi>

|                                       |                                       |                                       |                                       |                                       |
|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|---------------------------------------|
| PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 | PO #0012946 Approved Limit: \$1,000.00 |
| Item #                                | Quantity                              | Part                                  | Price                                 | Amount                                |
| 001                                   | 2                                     | Guitars                               | @ 100.00                              | 200.00                                |
| 002                                   | 2                                     | Trombones                             | @ 200.00                              | 400.00                                |
| 003                                   | 1                                     | Violins                               | @ 400.00                              | 400.00                                |
| Total:                                | Total:                                | Total:                                | Total:                                | 1,000.00                              |

</template>
</Parallel>

<Parallel>
<template #en>

Those three will be waiting a while.

</template>
<template #vi>

Ba người đó sẽ phải chờ một lúc.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.9 Over-cautious locking is interfering with people's work.

</template>
<template #vi>

Hình 6.9 Khóa quá thận trọng đang cản trở công việc của mọi người.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.10 Deadlock

</template>
<template #vi>

Hình 6.10 Deadlock

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="6.11">Figure 6.11</FigRef> Price is copied into Line Item. AGGREGATE invariant can now be enforced.

</template>
<template #vi>

<FigRef figs="6.11">Hình 6.11</FigRef> Giá được sao chép vào Line Item. Bất biến AGGREGATE giờ có thể được thực thi.

</template>
</Parallel>

<Parallel>
<template #en>

At this point we can begin to improve the model by incorporating the following knowledge of the business:

</template>
<template #vi>

Tại đây chúng ta có thể bắt đầu cải tiến model bằng cách tích hợp những hiểu biết nghiệp vụ sau:

</template>
</Parallel>

<Parallel>
<template #en>

1. Parts are used in many POs (high contention).
2. There are fewer changes to parts than there are to POs.
3. Changes to part prices do not necessarily propagate to existing POs. It depends on the time of a price change relative to the status of the PO.

</template>
<template #vi>

1. Các part được dùng trong nhiều PO (tranh chấp cao).
2. Có ít thay đổi đối với các part hơn so với các PO.
3. Các thay đổi về giá part không nhất thiết phải lan truyền đến các PO hiện có. Điều đó phụ thuộc vào thời điểm thay đổi giá so với trạng thái của PO.

</template>
</Parallel>

<Parallel>
<template #en>

Point 3 is particularly obvious when we consider archived POs that have already been delivered. They should, of course, show the prices as of the time they were filled, rather than current prices.

</template>
<template #vi>

Điểm 3 đặc biệt rõ ràng khi chúng ta xét đến các PO đã lưu trữ và đã được giao hàng. Chúng tất nhiên nên hiển thị giá tại thời điểm chúng được thực hiện, chứ không phải giá hiện tại.

</template>
</Parallel>

<figure id="fig-6-11" data-figs="6.11">
  <img src="/figs/ch06/fig-6-11.png" alt="Fig. 6.11" />
  <figcaption><strong>Fig. 6.11</strong> Price is copied into Line Item. AGGREGATE invariant can now be enforced.<br><strong>Hình 6.11</strong> Giá được sao chép vào Line Item. Bất biến AGGREGATE giờ có thể được thực thi.</figcaption>
</figure>

<Parallel>
<template #en>

An implementation consistent with this model would guarantee the invariant relating PO and its items, while changes to the price of a part would not have to immediately affect the items that reference it. Broader consistency rules could be addressed in other ways. For example, the system could present a queue of items with outdated prices to the users each day, so they could update or exempt each one. But this is not an invariant that must be enforced at all times. By making the dependency of line items on parts looser, we avoid contention and reflect the realities of the business better. At the same time, tightening the relationship of the PO and its line items guarantees that an important business rule will be followed.

</template>
<template #vi>

Một triển khai nhất quán với model này sẽ đảm bảo *bất biến* liên quan đến PO và các mục hàng của nó, trong khi các thay đổi về giá của một part sẽ không cần phải ảnh hưởng ngay lập tức đến các mục hàng tham chiếu đến nó. Các quy tắc nhất quán rộng hơn có thể được giải quyết theo những cách khác. Ví dụ, hệ thống có thể trình bày cho người dùng một hàng đợi các mục hàng có giá lỗi thời mỗi ngày, để họ có thể cập nhật hoặc miễn trừ từng mục. Nhưng đây không phải là *bất biến* phải được thực thi mọi lúc. Bằng cách làm cho sự phụ thuộc của các mục hàng vào các part lỏng hơn, chúng ta tránh được tranh chấp và phản ánh thực tế của nghiệp vụ tốt hơn. Đồng thời, việc thắt chặt mối quan hệ giữa PO và các mục hàng của nó đảm bảo rằng một quy tắc nghiệp vụ quan trọng sẽ được tuân thủ.

</template>
</Parallel>

<Parallel>
<template #en>

The AGGREGATE imposes an ownership of the PO and its items that is consistent with business practice. The creation and deletion of a PO and items are naturally tied together, while the creation and deletion of parts is independent.

</template>
<template #vi>

AGGREGATE áp đặt quyền sở hữu đối với PO và các mục hàng của nó theo cách nhất quán với thực tiễn nghiệp vụ. Việc tạo và xóa một PO cùng các mục hàng của nó được gắn kết tự nhiên với nhau, trong khi việc tạo và xóa các part là độc lập.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

AGGREGATES mark off the scope within which invariants have to be maintained at every stage of the life cycle. The following patterns, FACTORIES and REPOSITORIES, operate on AGGREGATES, encapsulating the complexity of specific life cycle transitions . . . .

</template>
<template #vi>

Các AGGREGATE đánh dấu phạm vi mà trong đó các *bất biến* phải được duy trì ở mọi giai đoạn của vòng đời. Các pattern tiếp theo, FACTORIES và REPOSITORIES, vận hành trên các AGGREGATE, đóng gói sự phức tạp của các giai đoạn chuyển đổi vòng đời cụ thể. . . .

</template>
</Parallel>
