---
title: "ENTITIES (A.K.A. REFERENCE OBJECTS)"
description: "Entity — đối tượng tham chiếu"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Quan hệ kết hợp (associations)</span><span class=\"nav-en\">Associations</span></span>"
  link: "/ch05/associations"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Value Object — đối tượng giá trị</span><span class=\"nav-en\">VALUE OBJECTS</span></span>"
  link: "/ch05/value-objects"
---

<BiHeading anchor="entities-a-k-a-reference-objects" en="ENTITIES (A.K.A. REFERENCE OBJECTS)" vi="Entity — đối tượng tham chiếu (ENTITY)" />

<img class="fig-inline" src="/figs/ch05/misc-013.png" alt="illustration" />

<Parallel>
<template #en>

Many objects are not fundamentally defined by their attributes, but rather by a thread of continuity and identity.

</template>
<template #vi>

Nhiều đối tượng không được định nghĩa bởi các thuộc tính của chúng, mà bởi một sợi liên tục của danh tính.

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

A landlady sued me, claiming major damages to her property. The papers I was served described an apartment with holes in the walls, stains on the carpet, and a noxious liquid in the sink that gave off caustic fumes that had made the kitchen wallpaper peel. The court documents named me as the tenant responsible for the damages, identifying me by name and by my then-current address. This was confusing to me, because I had never even visited that ruined place.

</template>
<template #vi>

Một chủ nhà đã kiện tôi, yêu cầu bồi thường thiệt hại lớn cho tài sản của bà. Các giấy tờ được trao cho tôi mô tả một căn hộ có lỗ trên tường, vết bẩn trên thảm, và một chất lỏng độc hại trong bồn rửa tỏa ra khói ăn mòn khiến giấy dán tường nhà bếp bị bong tróc. Hồ sơ tòa án chỉ đích danh tôi là người thuê chịu trách nhiệm về những thiệt hại đó, xác định tôi theo tên và địa chỉ hiện tại của tôi lúc đó. Điều này khiến tôi bối rối, vì tôi chưa bao giờ đặt chân vào căn hộ tàn tạ ấy.

</template>
</Parallel>

<Parallel>
<template #en>

After a moment, I realized that it must be a case of mistaken identity. I called the plaintiff and told her this, but she didn't believe me. The former tenant had been eluding her for months. How could I prove that I was not the same person who had cost her so much money? I was the only Eric Evans in the phone book.

</template>
<template #vi>

Sau một lúc, tôi nhận ra đây hẳn là trường hợp nhầm người. Tôi gọi điện cho nguyên đơn và nói với bà điều đó, nhưng bà không tin. Người thuê nhà cũ đã tránh né bà trong nhiều tháng. Làm sao tôi có thể chứng minh rằng tôi không phải người đã gây ra thiệt hại cho bà? Tôi là Eric Evans duy nhất trong danh bạ điện thoại.

</template>
</Parallel>

<Parallel>
<template #en>

Well, the phone book turned out to be my salvation. Because I had been living in the same apartment for two years, I asked her if she still had the previous year's book. After she found it and verified that my listing was the same (right next to my namesake's listing), she realized that I was not the person she wanted to sue, apologized, and promised to drop the case.

</template>
<template #vi>

Thì ra danh bạ điện thoại chính là cứu cánh của tôi. Vì tôi đã sống trong cùng căn hộ hai năm, tôi hỏi bà có còn cuốn danh bạ năm trước không. Sau khi tìm thấy và xác nhận rằng thông tin liệt kê của tôi không thay đổi (ngay cạnh thông tin liệt kê của người trùng tên với tôi), bà nhận ra rằng tôi không phải người bà muốn kiện, xin lỗi và hứa sẽ rút đơn.

</template>
</Parallel>

<Parallel>
<template #en>

Computers are not that resourceful. A case of mistaken identity in a software system leads to data corruption and program errors.

</template>
<template #vi>

Máy tính không linh hoạt như vậy. Một trường hợp nhầm danh tính trong hệ thống phần mềm dẫn đến hỏng dữ liệu và lỗi chương trình.

</template>
</Parallel>

<Parallel>
<template #en>

There are special technical challenges here, which I'll discuss in a bit, but first let's look at the fundamental issue: Many things are defined by their identity, and not by any attribute. In our typical conception, a person (to continue with the nontechnical example) has an identity that stretches from birth to death and even beyond. That person's physical attributes transform and ultimately disappear. The name may change. Financial relationships come and go. There is not a single attribute of a person that cannot change; yet the identity persists. Am I the same person I was at age five? This kind of metaphysical question is important in the search for effective domain models. Slightly rephrased: Does the user of the application care if I am the same person I was at age five?

</template>
<template #vi>

Có những thách thức kỹ thuật đặc biệt ở đây mà tôi sẽ thảo luận sau, nhưng trước tiên hãy nhìn vào vấn đề căn bản: Nhiều thứ được định nghĩa bởi danh tính của chúng, không phải bởi bất kỳ thuộc tính nào. Trong quan niệm thông thường của chúng ta, một con người (tiếp tục với ví dụ phi kỹ thuật) có một danh tính kéo dài từ khi sinh ra đến khi chết và thậm chí xa hơn. Các thuộc tính vật lý của người đó biến đổi và cuối cùng biến mất. Tên có thể thay đổi. Các quan hệ tài chính đến rồi đi. Không có một thuộc tính nào của một người mà không thể thay đổi; tuy nhiên danh tính vẫn tồn tại. Tôi có phải là cùng một người khi tôi năm tuổi không? Loại câu hỏi siêu hình học này quan trọng trong việc tìm kiếm các domain model hiệu quả. Nói lại một chút: Người dùng ứng dụng có quan tâm liệu tôi có phải là người tôi lúc năm tuổi không?

</template>
</Parallel>

<Parallel>
<template #en>

In a software system for tracking accounts due, that modest "customer" object may have a more colorful side. It accumulates status by prompt payment or is turned over to a bill-collection agency for failure to pay. It may lead a double life in another system altogether when the sales force extracts customer data into its contact management software. In any case, it is unceremoniously squashed flat to be stored in a database table. When new business stops flowing from that source, the customer object will be retired to an archive, a shadow of its former self.

</template>
<template #vi>

Trong một hệ thống phần mềm theo dõi các khoản phải thu, đối tượng "khách hàng" khiêm tốn ấy có thể có một khía cạnh sôi động hơn. Nó tích lũy uy tín nhờ thanh toán đúng hạn hoặc bị chuyển cho cơ quan thu nợ vì không thanh toán. Nó có thể dẫn một cuộc sống kép trong một hệ thống hoàn toàn khác khi lực lượng bán hàng trích xuất dữ liệu khách hàng vào phần mềm quản lý liên hệ của họ. Dù sao đi nữa, nó bị ép phẳng để lưu vào bảng cơ sở dữ liệu. Khi không còn giao dịch mới từ nguồn đó, đối tượng khách hàng sẽ bị lưu trữ vào kho, chỉ còn là cái bóng của chính nó.

</template>
</Parallel>

<Parallel>
<template #en>

Each of these forms of the customer is a different implementation based on a different programming language and technology. But when a phone call comes in with an order, it is important to know: Is this the customer who has the delinquent account? Is this the customer that Jack (a particular sales representative) has been working with for weeks? Is this a completely new customer?

</template>
<template #vi>

Mỗi dạng này của khách hàng là một cài đặt khác nhau dựa trên ngôn ngữ lập trình và công nghệ khác nhau. Nhưng khi có cuộc gọi đến kèm đơn hàng, điều quan trọng cần biết là: Đây có phải khách hàng có tài khoản nợ quá hạn không? Đây có phải khách hàng mà Jack (một đại diện bán hàng cụ thể) đã làm việc trong nhiều tuần không? Đây có phải là khách hàng hoàn toàn mới không?

</template>
</Parallel>

<Parallel>
<template #en>

A conceptual identity has to be matched between multiple implementations of the objects, its stored forms, and real-world actors such as the phone caller. Attributes may not match. A sales representative may have entered an address update into the contact software, which is just being propagated to accounts due. Two customer contacts may have the same name. In distributed software, multiple users could be entering data from different sources, causing update transactions to propagate through the system to be reconciled in different databases asynchronously.

</template>
<template #vi>

Một danh tính khái niệm phải được khớp giữa nhiều cài đặt của các đối tượng, các dạng lưu trữ của nó, và các tác nhân thực tế như người gọi điện. Các thuộc tính có thể không khớp. Một đại diện bán hàng có thể đã nhập cập nhật địa chỉ vào phần mềm liên hệ, đang được lan truyền đến tài khoản phải thu. Hai liên hệ khách hàng có thể có cùng tên. Trong phần mềm phân tán, nhiều người dùng có thể đang nhập dữ liệu từ các nguồn khác nhau, khiến các giao dịch cập nhật lan truyền qua hệ thống để được hòa giải trong các cơ sở dữ liệu khác nhau một cách bất đồng bộ.

</template>
</Parallel>

<Parallel>
<template #en>

Object modeling tends to lead us to focus on the attributes of an object, but the fundamental concept of an ENTITY is an abstract continuity threading through a life cycle and even passing through multiple forms.

</template>
<template #vi>

Mô hình hóa đối tượng có xu hướng dẫn chúng ta tập trung vào các thuộc tính của đối tượng, nhưng khái niệm căn bản của một ENTITY là một sự liên tục trừu tượng xuyên suốt vòng đời và thậm chí đi qua nhiều dạng.

</template>
</Parallel>

<Parallel>
<template #en>

Some objects are not defined primarily by their attributes. They represent a thread of identity that runs through time and often across distinct representations. Sometimes such an object must be matched with another object even though attributes differ. An object must be distinguished from other objects even though they might have the same attributes. Mistaken identity can lead to data corruption.

</template>
<template #vi>

Một số đối tượng không được định nghĩa chủ yếu bởi các thuộc tính của chúng. Chúng đại diện cho một sợi danh tính chạy qua thời gian và thường xuyên qua các biểu diễn riêng biệt. Đôi khi một đối tượng như vậy phải được khớp với một đối tượng khác mặc dù các thuộc tính khác nhau. Một đối tượng phải được phân biệt với các đối tượng khác mặc dù chúng có thể có cùng thuộc tính. Nhầm danh tính có thể dẫn đến hỏng dữ liệu.

</template>
</Parallel>

<Parallel>
<template #en>

An object defined primarily by its identity is called an ENTITY. 1 ENTITIES have special modeling and design considerations. They have life cycles that can radically change their form and content, but a thread of continuity must be maintained. Their identities must be defined so that they can be effectively tracked. Their class definitions, responsibilities, attributes, and associations should revolve around who they are, rather than the particular attributes they carry. Even for ENTITIES that don't transform so radically or have such complicated life cycles, placing them in the semantic category leads to more lucid models and more robust implementations.

</template>
<template #vi>

Một đối tượng được định nghĩa chủ yếu bởi danh tính của nó được gọi là ENTITY.<sup>1</sup> ENTITY có các cân nhắc mô hình hóa và thiết kế đặc biệt. Chúng có các vòng đời có thể thay đổi triệt để dạng và nội dung của chúng, nhưng một sợi liên tục phải được duy trì. Danh tính của chúng phải được định nghĩa để chúng có thể được theo dõi hiệu quả. Định nghĩa class, trách nhiệm, thuộc tính và association của chúng nên xoay quanh chúng là ai, hơn là các thuộc tính cụ thể mà chúng mang. Ngay cả đối với các ENTITY không biến đổi triệt để như vậy hoặc có các vòng đời phức tạp như vậy, việc đặt chúng vào danh mục ngữ nghĩa này cũng dẫn đến các model rõ ràng hơn và các cài đặt vững chắc hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, most "ENTITIES" in a software system are not people or entities in the usual sense of the word. An ENTITY is anything that has continuity through a life cycle and distinctions independent of attributes that are important to the application's user. It could be a person, a city, a car, a lottery ticket, or a bank transaction.

</template>
<template #vi>

Tất nhiên, hầu hết các "ENTITY" trong một hệ thống phần mềm không phải là con người hay các thực thể theo nghĩa thông thường của từ này. ENTITY là bất cứ thứ gì có tính liên tục qua một vòng đời và có sự phân biệt độc lập với các thuộc tính quan trọng đối với người dùng ứng dụng. Nó có thể là một người, một thành phố, một chiếc xe hơi, một vé xổ số, hoặc một giao dịch ngân hàng.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, not all objects in the model are ENTITIES, with meaningful identities. This issue is confused by the fact that objectoriented languages build "identity" operations into every object (for example, the "==" operator in Java). These operations determine if two references point to the same object by comparing their location in memory or by some other mechanism. In this sense, every object instance has identity. In the domain of, say, creating a Java runtime environment or a technical framework for caching remote objects locally, every object instance may indeed be an ENTITY. But this identity mechanism means very little in other application domains. Identity is a subtle and meaningful attribute of ENTITIES, which can't be turned over to the automatic features of the language.

</template>
<template #vi>

Mặt khác, không phải tất cả các đối tượng trong model đều là ENTITY với danh tính có ý nghĩa. Vấn đề này bị nhầm lẫn bởi thực tế là các ngôn ngữ hướng đối tượng tích hợp các thao tác "danh tính" vào mọi đối tượng (ví dụ, toán tử "==" trong Java). Các thao tác này xác định xem hai tham chiếu có trỏ đến cùng một đối tượng hay không bằng cách so sánh vị trí của chúng trong bộ nhớ hoặc bằng một số cơ chế khác. Theo nghĩa này, mọi thể hiện đối tượng đều có danh tính. Trong domain của, chẳng hạn, tạo môi trường runtime Java hoặc một khung kỹ thuật để cache các đối tượng từ xa cục bộ, mọi thể hiện đối tượng thực sự có thể là một ENTITY. Nhưng cơ chế danh tính này có ý nghĩa rất ít trong các domain ứng dụng khác. Danh tính là một thuộc tính tinh tế và có ý nghĩa của ENTITY, không thể giao cho các tính năng tự động của ngôn ngữ.

</template>
</Parallel>

<Parallel>
<template #en>

1. A model ENTITY is not the same thing as a Java "entity bean." Entity beans were meant as a framework for implementing ENTITIES, more or less, but it hasn't worked out that way. Most ENTITIES are implemented as ordinary objects. Regardless of how they are implemented, ENTITIES are a fundamental distinction in a domain model.

</template>
<template #vi>

1. Một model ENTITY không giống như "entity bean" trong Java. Entity bean được thiết kế như một khung để cài đặt ENTITY, nhiều hay ít, nhưng thực tế không như vậy. Hầu hết ENTITY được cài đặt như các đối tượng thông thường. Bất kể chúng được cài đặt như thế nào, ENTITY là một phân biệt cơ bản trong domain model.

</template>
</Parallel>

<Parallel>
<template #en>

Consider transactions in a banking application. Two deposits of the same amount to the same account on the same day are still distinct transactions, so they have identity and are ENTITIES. On the other hand, the amount attributes of those two transactions are probably instances of some money object. These values have no identity, since there is no usefulness in distinguishing them. In fact, two objects can have the same identity without having the same attributes or even, necessarily, being of the same class. When the bank customer is reconciling the transactions of the bank statement with the transactions of the check registry, the task is, specifically, to match transactions that have the same identity, even though they were recorded by different people on different dates (the bank clearing date being later than the date on the check). The purpose of the check number is to serve as a unique identifier for this purpose, whether the problem is being handled by a computer program or by hand. Deposits and cash withdrawals, which don't have an identifying number, can be trickier, but the same principle applies: each transaction is an ENTITY, which appears in at least two forms.

</template>
<template #vi>

Hãy xem xét các giao dịch trong ứng dụng ngân hàng. Hai khoản tiền gửi cùng số tiền vào cùng tài khoản trong cùng ngày vẫn là các giao dịch riêng biệt, vì vậy chúng có danh tính và là ENTITY. Mặt khác, các thuộc tính số tiền của hai giao dịch đó có thể là các thể hiện của một đối tượng tiền tệ nào đó. Các giá trị này không có danh tính, vì không có ích gì trong việc phân biệt chúng. Trên thực tế, hai đối tượng có thể có cùng danh tính mà không có cùng thuộc tính hoặc thậm chí không nhất thiết thuộc cùng một class. Khi khách hàng ngân hàng đối chiếu các giao dịch của sao kê ngân hàng với các giao dịch của sổ séc, nhiệm vụ cụ thể là khớp các giao dịch có cùng danh tính, mặc dù chúng được ghi lại bởi những người khác nhau vào các ngày khác nhau (ngày thanh toán của ngân hàng muộn hơn ngày trên séc). Mục đích của số séc là phục vụ như một định danh duy nhất cho mục đích này, dù vấn đề được xử lý bởi chương trình máy tính hay bằng tay. Các khoản tiền gửi và rút tiền mặt, không có số nhận dạng, có thể phức tạp hơn, nhưng nguyên tắc tương tự áp dụng: mỗi giao dịch là một ENTITY, xuất hiện ở ít nhất hai dạng.

</template>
</Parallel>

<Parallel>
<template #en>

It is common for identity to be significant outside a particular software system, as is the case with the banking transactions and the apartment tenants. But sometimes the identity is important only in the context of the system, such as the identity of a computer process.

</template>
<template #vi>

Danh tính thường có ý nghĩa ngoài một hệ thống phần mềm cụ thể, như trường hợp các giao dịch ngân hàng và người thuê nhà. Nhưng đôi khi danh tính chỉ quan trọng trong bối cảnh của hệ thống, chẳng hạn như danh tính của một tiến trình máy tính.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vì vậy:

</template>
</Parallel>

<Parallel>
<template #en>

When an object is distinguished by its identity, rather than its attributes, make this primary to its definition in the model. Keep the class definition simple and focused on life cycle continuity and identity. Define a means of distinguishing each object regardless of its form or history. Be alert to requirements that call for matching objects by attributes. Define an operation that is guaranteed to produce a unique result for each object, possibly by attaching a symbol that is guaranteed unique. This means of identification may come from the outside, or it may be an arbitrary identifier created by and for the system, but it must correspond to the identity distinctions in the model. The model must define what it means to be the same thing.

</template>
<template #vi>

Khi một đối tượng được phân biệt bởi danh tính của nó, thay vì các thuộc tính của nó, hãy làm điều này là ưu tiên hàng đầu trong định nghĩa của nó trong model. Giữ định nghĩa class đơn giản và tập trung vào tính liên tục của vòng đời và danh tính. Định nghĩa một phương tiện để phân biệt từng đối tượng bất kể dạng hay lịch sử của nó. Chú ý đến các yêu cầu kêu gọi khớp các đối tượng theo thuộc tính. Định nghĩa một thao tác được đảm bảo tạo ra kết quả duy nhất cho từng đối tượng, có thể bằng cách gắn một ký hiệu được đảm bảo là duy nhất. Phương tiện nhận dạng này có thể đến từ bên ngoài, hoặc nó có thể là một định danh tùy ý được tạo ra bởi và cho hệ thống, nhưng nó phải tương ứng với các phân biệt danh tính trong model. Model phải định nghĩa ý nghĩa của việc là cùng một thứ.

</template>
</Parallel>

<Parallel>
<template #en>

Identity is not intrinsic to a thing in the world; it is a meaning superimposed because it is useful. In fact, the same real-world thing might or might not be represented as an ENTITY in a domain model.

</template>
<template #vi>

Danh tính không phải là cố hữu với một thứ trong thế giới; nó là ý nghĩa được áp đặt vì nó hữu ích. Trên thực tế, cùng một thứ trong thế giới thực có thể hoặc không thể được biểu diễn như một ENTITY trong domain model.

</template>
</Parallel>

<Parallel>
<template #en>

An application for booking seats in a stadium might treat seats and attendees as ENTITIES. In the case of assigned seating, in which each ticket has a seat number on it, the seat is an ENTITY. Its identifier is the seat number, which is unique within the stadium. The seat may have many other attributes, such as its location, whether the view is obstructed, and the price, but only the seat number, or a unique row and position, is used to identify and distinguish seats.

</template>
<template #vi>

Một ứng dụng đặt chỗ trong sân vận động có thể coi chỗ ngồi và người tham dự là ENTITY. Trong trường hợp chỗ ngồi được phân công, trong đó mỗi vé có số ghế trên đó, ghế là một ENTITY. Định danh của nó là số ghế, là duy nhất trong sân vận động. Ghế có thể có nhiều thuộc tính khác, như vị trí của nó, liệu tầm nhìn có bị che khuất không, và giá, nhưng chỉ có số ghế, hoặc hàng và vị trí duy nhất, được sử dụng để xác định và phân biệt các ghế.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, if the event is "general admission," meaning that ticket holders sit wherever they find an empty seat, there is no need to distinguish individual seats. Only the total number of seats is important. Although the seat numbers are still engraved on the physical seats, there is no need for the software to track them. In fact, it would be erroneous for the model to associate specific seat numbers with tickets, because there is no such constraint at a general admission event. In such a case, seats are not ENTITIES, and no identifier is needed.

</template>
<template #vi>

Mặt khác, nếu sự kiện là "vào cửa chung," nghĩa là người giữ vé ngồi bất cứ đâu họ tìm thấy chỗ trống, thì không cần phân biệt từng ghế. Chỉ tổng số ghế là quan trọng. Mặc dù số ghế vẫn được khắc trên các ghế vật lý, nhưng phần mềm không cần theo dõi chúng. Trên thực tế, sẽ là sai lầm nếu model liên kết các số ghế cụ thể với các vé, vì không có ràng buộc như vậy tại sự kiện vào cửa chung. Trong trường hợp như vậy, ghế không phải là ENTITY, và không cần định danh.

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

<BiHeading anchor="entities-a-k-a-reference-objects-s1" en="Modeling ENTITIES" vi="Mô hình hóa ENTITY" />

<Parallel>
<template #en>

It is natural to think about the attributes when modeling an object, and it is quite important to think about its behavior. But the most basic responsibility of ENTITIES is to establish continuity so that behavior can be clear and predictable. They do this best if they are kept spare. Rather than focusing on the attributes or even the behavior, strip the ENTITY object's definition down to the most intrinsic characteristics, particularly those that identify it or are commonly used to find or match it. Add only behavior that is essential to the concept and attributes that are required by that behavior. Beyond that, look to remove behavior and attributes into other objects associated with the core ENTITY. Some of these will be other ENTITIES. Some will be VALUE OBJECTS, which is the next pattern in this chapter. Beyond identity issues, ENTITIES tend to fulfill their responsibilities by coordinating the operations of objects they own.

</template>
<template #vi>

Việc nghĩ về các thuộc tính khi mô hình hóa một đối tượng là tự nhiên, và việc nghĩ về hành vi của nó cũng khá quan trọng. Nhưng trách nhiệm cơ bản nhất của ENTITY là thiết lập tính liên tục để hành vi có thể rõ ràng và có thể dự đoán được. Chúng làm điều này tốt nhất nếu chúng được giữ gọn gàng. Thay vì tập trung vào các thuộc tính hoặc thậm chí hành vi, hãy thu hẹp định nghĩa của đối tượng ENTITY xuống còn các đặc điểm cốt lõi nhất, đặc biệt là những đặc điểm xác định nó hoặc thường được dùng để tìm hoặc khớp nó. Chỉ thêm hành vi thiết yếu với khái niệm và các thuộc tính được yêu cầu bởi hành vi đó. Ngoài ra, hãy tìm cách di chuyển hành vi và thuộc tính vào các đối tượng khác liên kết với ENTITY cốt lõi. Một số trong số chúng sẽ là các ENTITY khác. Một số sẽ là VALUE OBJECT, là pattern tiếp theo trong chương này. Ngoài các vấn đề danh tính, ENTITY có xu hướng thực hiện trách nhiệm của chúng bằng cách phối hợp các thao tác của các đối tượng mà chúng sở hữu.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="5.5">Figure 5.5</FigRef> Attributes associated with identity stay with the ENTITY.

</template>
<template #vi>

<FigRef figs="5.5">Hình 5.5</FigRef> Các thuộc tính liên quan đến danh tính ở lại với ENTITY.

</template>
</Parallel>

<figure id="fig-5-5" data-figs="5.5">
  <img src="/figs/ch05/fig-5-5.png" alt="Fig. 5.5" />
  <figcaption><strong>Fig. 5.5</strong> Attributes associated with identity stay with the ENTITY.<br><strong>Hình 5.5</strong> <em>Các thuộc tính liên quan đến danh tính ở lại với ENTITY.</em></figcaption>
</figure>

<Parallel>
<template #en>

The customerID is the one and only identifier of the Customer ENTITY in <FigRef figs="5.5">Figure 5.5</FigRef>, but the phone number and address would often be used to find or match a Customer. The name does not define a person's identity, but it is often used as part of the means of determining it. In this example, the phone and address attributes moved into Customer, but on a real project, that choice would depend on how the domain's customers are typically matched or distinguished. For example, if a Customer has many contact phone numbers for different purposes, then the phone number is not associated with identity and should stay with the Sales Contact.

</template>
<template #vi>

customerID là định danh duy nhất của Customer ENTITY trong <FigRef figs="5.5">Hình 5.5</FigRef>, nhưng số điện thoại và địa chỉ thường được dùng để tìm hoặc khớp một Customer. Tên không định nghĩa danh tính của một người, nhưng nó thường được dùng như một phần của phương tiện xác định nó. Trong ví dụ này, các thuộc tính điện thoại và địa chỉ chuyển vào Customer, nhưng trong dự án thực tế, lựa chọn đó sẽ phụ thuộc vào cách các khách hàng của domain thường được khớp hoặc phân biệt. Ví dụ, nếu một Customer có nhiều số điện thoại liên hệ cho các mục đích khác nhau, thì số điện thoại không liên quan đến danh tính và nên ở lại với Sales Contact.

</template>
</Parallel>

<BiHeading anchor="entities-a-k-a-reference-objects-s2" en="Designing the Identity Operation" vi="Thiết kế thao tác xác định danh tính" />

<Parallel>
<template #en>

Each ENTITY must have an operational way of establishing its identity with another object-distinguishable even from another object with the same descriptive attributes. An identifying attribute must be guaranteed to be unique within the system however that system is defined-even if distributed, even when objects are archived.

</template>
<template #vi>

Mỗi ENTITY phải có một cách thức hoạt động để thiết lập danh tính của nó với một đối tượng khác — có thể phân biệt ngay cả với một đối tượng khác có cùng các thuộc tính mô tả. Một thuộc tính nhận dạng phải được đảm bảo là duy nhất trong hệ thống dù hệ thống đó được định nghĩa thế nào — ngay cả khi phân tán, ngay cả khi các đối tượng được lưu trữ.

</template>
</Parallel>

<Parallel>
<template #en>

As mentioned earlier, object-oriented languages have "identity" operations that determine if two references point to the same object by comparing the objects' locations in memory. This kind of identity tracking is too fragile for our purposes. In most technologies for persistent storage of objects, every time an object is retrieved from a database, a new instance is created, and so the initial identity is lost. Every time an object is transmitted across a network, a new instance is created on the destination, and once again the identity is lost. The problem can be even worse when multiple versions of the same object exist in the system, such as when updates propagate through a distributed database.

</template>
<template #vi>

Như đã đề cập trước đó, các ngôn ngữ hướng đối tượng có các thao tác "danh tính" xác định xem hai tham chiếu có trỏ đến cùng một đối tượng hay không bằng cách so sánh vị trí của các đối tượng trong bộ nhớ. Loại theo dõi danh tính này quá mong manh cho mục đích của chúng ta. Trong hầu hết các công nghệ lưu trữ bền vững của đối tượng, mỗi lần một đối tượng được lấy từ cơ sở dữ liệu, một thể hiện mới được tạo ra, và do đó danh tính ban đầu bị mất. Mỗi lần một đối tượng được truyền qua mạng, một thể hiện mới được tạo ra tại đích đến, và một lần nữa danh tính bị mất. Vấn đề có thể còn tệ hơn khi nhiều phiên bản của cùng một đối tượng tồn tại trong hệ thống, chẳng hạn như khi các cập nhật lan truyền qua cơ sở dữ liệu phân tán.

</template>
</Parallel>

<Parallel>
<template #en>

Even with frameworks that simplify these technical problems, the fundamental issue exists: How do you know that two objects represent the same conceptual ENTITY? The definition of identity emerges from the model. Defining identity demands understanding of the domain.

</template>
<template #vi>

Ngay cả với các framework đơn giản hóa những vấn đề kỹ thuật này, vấn đề cơ bản vẫn tồn tại: Làm thế nào bạn biết rằng hai đối tượng đại diện cho cùng một ENTITY khái niệm? Định nghĩa của danh tính xuất hiện từ model. Định nghĩa danh tính đòi hỏi hiểu biết về domain.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes certain data attributes, or combinations of attributes, can be guaranteed or simply constrained to be unique within the system. This approach provides a unique key for the ENTITY. Daily newspapers, for example, might be identified by the name of the newspaper, the city, and the date of publication. (But watch out for extra editions and name changes!)

</template>
<template #vi>

Đôi khi một số thuộc tính dữ liệu nhất định, hoặc tổ hợp của các thuộc tính, có thể được đảm bảo hoặc đơn giản là bị ràng buộc để là duy nhất trong hệ thống. Cách tiếp cận này cung cấp một khóa duy nhất cho ENTITY. Báo hàng ngày, ví dụ, có thể được xác định bởi tên báo, thành phố và ngày xuất bản. (Nhưng hãy cẩn thận với các ấn bản đặc biệt và thay đổi tên!)

</template>
</Parallel>

<Parallel>
<template #en>

When there is no true unique key made up of the attributes of an object, another common solution is to attach to each instance a symbol (such as a number or a string) that is unique within the class. Once this ID symbol is created and stored as an attribute of the ENTITY, it is designated immutable. It must never change, even if the development system is unable to directly enforce this rule. For example, the ID attribute is preserved as the object gets flattened into a database and reconstructed. Sometimes a technical framework helps with this process, but otherwise it just takes engineering discipline.

</template>
<template #vi>

Khi không có khóa duy nhất thực sự được tạo thành từ các thuộc tính của một đối tượng, một giải pháp phổ biến khác là gắn vào mỗi thể hiện một ký hiệu (như một số hoặc một chuỗi) là duy nhất trong class. Một khi ký hiệu ID này được tạo và lưu trữ như một thuộc tính của ENTITY, nó được chỉ định là bất biến. Nó không bao giờ được thay đổi, ngay cả khi hệ thống phát triển không thể trực tiếp thực thi quy tắc này. Ví dụ, thuộc tính ID được bảo tồn khi đối tượng bị ép phẳng vào cơ sở dữ liệu và được tái tạo. Đôi khi một khung kỹ thuật giúp đỡ trong quá trình này, nhưng nếu không thì chỉ cần kỷ luật kỹ thuật.

</template>
</Parallel>

<Parallel>
<template #en>

Often the ID is generated automatically by the system. The generation algorithm must guarantee uniqueness within the system, which can be a challenge with concurrent processing and in distributed systems. Generating such an ID may require techniques that are beyond the scope of this book. The goal here is to point out when the considerations arise, so that developers are aware they have a problem to solve and know how to narrow down their concerns to the critical areas. The key is to recognize that identity concerns hinge on specific aspects of the model. Often, the means of identification demand a careful study of the domain, as well.

</template>
<template #vi>

Thường thì ID được tạo tự động bởi hệ thống. Thuật toán tạo phải đảm bảo tính duy nhất trong hệ thống, điều này có thể là thách thức với xử lý đồng thời và trong các hệ thống phân tán. Tạo ID như vậy có thể đòi hỏi các kỹ thuật nằm ngoài phạm vi của cuốn sách này. Mục tiêu ở đây là chỉ ra khi nào các cân nhắc này phát sinh, để các lập trình viên biết họ có một vấn đề cần giải quyết và biết cách thu hẹp mối quan tâm của họ xuống các khu vực quan trọng. Điều quan trọng là nhận ra rằng các mối quan tâm về danh tính phụ thuộc vào các khía cạnh cụ thể của model. Thông thường, phương tiện nhận dạng cũng đòi hỏi một nghiên cứu cẩn thận về domain.

</template>
</Parallel>

<Parallel>
<template #en>

When the ID is automatically generated, the user may never need to see it. The ID may be needed only internally, such as in a contact management application that lets the user find records by a person's name. The program needs to be able to distinguish two contacts with exactly the same name in a simple, unambiguous way. The unique, internal IDs let the system do just that. After retrieving the two distinct items, the system will show two separate contacts to the user, but the IDs may not be shown. The user will distinguish them on the basis of their company, their location, and so on.

</template>
<template #vi>

Khi ID được tạo tự động, người dùng có thể không bao giờ cần thấy nó. ID có thể chỉ cần thiết nội bộ, chẳng hạn như trong một ứng dụng quản lý liên hệ cho phép người dùng tìm bản ghi theo tên người. Chương trình cần có khả năng phân biệt hai liên hệ có cùng tên theo cách đơn giản và rõ ràng. Các ID nội bộ duy nhất cho phép hệ thống làm chính xác điều đó. Sau khi lấy hai mục riêng biệt, hệ thống sẽ hiển thị hai liên hệ riêng biệt cho người dùng, nhưng các ID có thể không được hiển thị. Người dùng sẽ phân biệt chúng dựa trên công ty, vị trí của họ, v.v.

</template>
</Parallel>

<Parallel>
<template #en>

Finally, there are cases in which a generated ID is of interest to the user. When I ship a package through a parcel delivery service, I'm given a tracking number, generated by the shipping company's software, which I can use to identify and follow up on my package. When I book airline tickets or reserve a hotel, I'm given confirmation numbers that are unique identifiers for the transaction.

</template>
<template #vi>

Cuối cùng, có những trường hợp ID được tạo ra có ý nghĩa với người dùng. Khi tôi gửi một gói hàng qua dịch vụ chuyển phát, tôi được cung cấp một số theo dõi, được tạo bởi phần mềm của công ty vận chuyển, mà tôi có thể dùng để xác định và theo dõi gói hàng của mình. Khi tôi đặt vé máy bay hoặc đặt khách sạn, tôi được cung cấp số xác nhận là định danh duy nhất cho giao dịch.

</template>
</Parallel>

<Parallel>
<template #en>

In some cases, the uniqueness of the ID must apply beyond the computer system's boundaries. For example, if medical records are being exchanged between two hospitals that have separate computer systems, ideally each system will use the same patient ID, but this is difficult if they generate their own symbol. Such systems often use an identifier issued by some other institution, typically a government agency. In the United States, the Social Security number is often used by hospitals as an identifier for a person. Such methods are not foolproof. Not everyone has a Social Security number (children and nonresidents of the United States, especially), and many people object to its use, for privacy reasons.

</template>
<template #vi>

Trong một số trường hợp, tính duy nhất của ID phải áp dụng ra ngoài ranh giới của hệ thống máy tính. Ví dụ, nếu hồ sơ y tế đang được trao đổi giữa hai bệnh viện có các hệ thống máy tính riêng biệt, lý tưởng là mỗi hệ thống sẽ sử dụng cùng ID bệnh nhân, nhưng điều này khó khăn nếu chúng tạo ra ký hiệu riêng của mình. Các hệ thống như vậy thường sử dụng định danh do một tổ chức khác cấp, thường là cơ quan chính phủ. Ở Hoa Kỳ, số An sinh Xã hội thường được các bệnh viện sử dụng như một định danh cho một người. Các phương pháp như vậy không phải là không có lỗi. Không phải ai cũng có số An sinh Xã hội (trẻ em và không phải cư dân Hoa Kỳ, đặc biệt), và nhiều người phản đối việc sử dụng nó vì lý do quyền riêng tư.

</template>
</Parallel>

<Parallel>
<template #en>

In less formal situations (say, video rental), telephone numbers are used as identifiers. But a telephone can be shared. The number can change. An old number can even be reassigned to a different person.

</template>
<template #vi>

Trong các tình huống ít trang trọng hơn (chẳng hạn, thuê phim), số điện thoại được sử dụng làm định danh. Nhưng một điện thoại có thể được chia sẻ. Số có thể thay đổi. Một số cũ thậm chí có thể được gán lại cho một người khác.

</template>
</Parallel>

<Parallel>
<template #en>

For these reasons, specially assigned identifiers are often used (such as frequent flier numbers), and other attributes, such as phone numbers and Social Security numbers, are used to match and verify. In any case, when the application requires an external ID, the users of the system become responsible for supplying IDs that are unique, and the system must give them adequate tools to handle exceptions that arise.

</template>
<template #vi>

Vì những lý do này, các định danh được chỉ định đặc biệt thường được sử dụng (như số khách hàng thường xuyên), và các thuộc tính khác, như số điện thoại và số An sinh Xã hội, được dùng để khớp và xác minh. Trong mọi trường hợp, khi ứng dụng yêu cầu ID bên ngoài, người dùng hệ thống trở nên có trách nhiệm cung cấp các ID là duy nhất, và hệ thống phải cung cấp cho họ các công cụ đầy đủ để xử lý các ngoại lệ phát sinh.

</template>
</Parallel>

<Parallel>
<template #en>

Given all these technical problems, it is easy to lose sight of the underlying conceptual problem: What does it mean for two objects to be the same thing? It is easy enough to stamp each object with an ID, or to write an operation that compares two instances, but if these IDs or operations don't correspond to some meaningful distinction in the domain, they just confuse matters more. This is why identityassigning operations often involve human input. Checkbook reconciliation software, for instance, may offer likely matches, but the user is expected to make the final determination.

</template>
<template #vi>

Với tất cả những vấn đề kỹ thuật này, dễ dàng mất đi nhận thức về vấn đề khái niệm căn bản: Ý nghĩa của hai đối tượng là cùng một thứ là gì? Đủ dễ dàng để đánh dấu mỗi đối tượng với một ID, hoặc viết một thao tác so sánh hai thể hiện, nhưng nếu các ID hay thao tác này không tương ứng với một sự phân biệt có ý nghĩa trong domain, chúng chỉ làm rối rắm vấn đề hơn. Đó là lý do tại sao các thao tác gán danh tính thường liên quan đến đầu vào của con người. Phần mềm đối chiếu sổ séc, chẳng hạn, có thể đề xuất các kết quả khớp có thể, nhưng người dùng được kỳ vọng sẽ đưa ra quyết định cuối cùng.

</template>
</Parallel>
