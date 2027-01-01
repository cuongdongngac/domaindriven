---
title: "VALUE OBJECTS"
description: "Value Object — đối tượng giá trị"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Entity — đối tượng tham chiếu</span><span class=\"nav-en\">ENTITIES (A.K.A. REFERENCE OBJECTS)</span></span>"
  link: "/ch05/entities-a-k-a-reference-objects"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Service — dịch vụ miền</span><span class=\"nav-en\">SERVICES</span></span>"
  link: "/ch05/services"
---

<BiHeading anchor="value-objects" en="VALUE OBJECTS" vi="Value Object — đối tượng giá trị" />

<img class="fig-inline" src="/figs/ch05/misc-014.png" alt="illustration" />

<Parallel>
<template #en>

Many objects have no conceptual identity. These objects describe some characteristic of a thing.

</template>
<template #vi>

Nhiều đối tượng không có danh tính khái niệm. Các đối tượng này mô tả một số đặc điểm của một thứ gì đó.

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

When a child is drawing, he cares about the color of the marker he chooses, and he may care about the sharpness of the tip. But if there are two markers of the same color and shape, he probably won't care which one he uses. If a marker is lost and replaced by another of the same color from a new pack, he can resume his work unconcerned about the switch.

</template>
<template #vi>

Khi một đứa trẻ đang vẽ, nó quan tâm đến màu sắc của bút đánh dấu nó chọn, và có thể quan tâm đến độ sắc của đầu bút. Nhưng nếu có hai bút đánh dấu có cùng màu và hình dạng, nó có lẽ không quan tâm bút nào nó dùng. Nếu một bút bị mất và được thay thế bằng một bút khác cùng màu từ một hộp mới, nó có thể tiếp tục công việc của mình mà không lo lắng về sự đổi chỗ.

</template>
</Parallel>

<Parallel>
<template #en>

Ask the child about the various drawings on the refrigerator, and he will quickly distinguish those he made from those his sister made. He and his sister have useful identities, as do their completed drawings. But imagine how complicated it would be if he had to track which lines in a drawing were made by each marker. Drawing would no longer be child's play.

</template>
<template #vi>

Hỏi đứa trẻ về các bức tranh khác nhau trên tủ lạnh, và nó sẽ nhanh chóng phân biệt những bức nó vẽ với những bức chị/em gái nó vẽ. Nó và chị/em gái nó có danh tính hữu ích, cũng như các bức tranh đã hoàn thành của họ. Nhưng hãy tưởng tượng sẽ phức tạp đến mức nào nếu nó phải theo dõi những đường nét nào trong một bức tranh được vẽ bằng mỗi bút đánh dấu. Vẽ tranh sẽ không còn là trò chơi của trẻ nữa.

</template>
</Parallel>

<Parallel>
<template #en>

Because the most conspicuous objects in a model are usually ENTITIES, and because it is so important to track each ENTITY's identity, it is natural to consider assigning an identity to all domain objects. Indeed, some frameworks assign a unique ID to every object.

</template>
<template #vi>

Vì các đối tượng dễ nhận thấy nhất trong một model thường là ENTITY, và vì việc theo dõi danh tính của từng ENTITY rất quan trọng, nên tự nhiên mà nghĩ đến việc gán danh tính cho tất cả các đối tượng miền. Thực vậy, một số framework gán một ID duy nhất cho mọi đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

The system has to cope with all that tracking, and many possible performance optimizations are ruled out. Analytical effort is required to define meaningful identities and work out foolproof ways to track

</template>
<template #vi>

Hệ thống phải đối phó với tất cả việc theo dõi đó, và nhiều tối ưu hóa hiệu năng có thể có bị loại trừ. Nỗ lực phân tích được yêu cầu để định nghĩa các danh tính có ý nghĩa và tìm ra các cách đáng tin cậy để theo dõi

</template>
</Parallel>

<Parallel>
<template #en>

**Is "Address" a VALUE OBJECT? Who's Asking?**

</template>
<template #vi>

**"Địa chỉ" có phải là VALUE OBJECT không? Hỏi với mục đích gì?**

</template>
</Parallel>

<Parallel>
<template #en>

In software for a mailorder company, an address is needed to confirm the credit card, and to address the parcel. But if a roommate also orders from the same company, it is not important to realize they are in the same location. Address is a VALUE OBJECT.

</template>
<template #vi>

Trong phần mềm cho một công ty đặt hàng qua thư, địa chỉ cần thiết để xác nhận thẻ tín dụng và địa chỉ gói hàng. Nhưng nếu một người bạn cùng phòng cũng đặt hàng từ cùng công ty, điều đó không quan trọng là họ ở cùng một địa điểm. Địa chỉ là một VALUE OBJECT.

</template>
</Parallel>

<Parallel>
<template #en>

In software for the postal service, intended to organize delivery routes, the country could be formed into a hierarchy of regions, cities, postal zones, and blocks, terminating in individual addresses. These address objects would derive their zip code from their parent in the hierarchy, and if the postal service decided to reassign postal zones, all the addresses within would go along for the ride. Here, Address is an ENTITY.

</template>
<template #vi>

Trong phần mềm cho dịch vụ bưu chính, dùng để tổ chức các tuyến giao hàng, đất nước có thể được tổ chức thành hệ thống phân cấp gồm các vùng, thành phố, khu vực bưu chính và các khối, kết thúc tại các địa chỉ cá nhân. Các đối tượng địa chỉ này sẽ lấy mã zip từ cha của chúng trong hệ thống phân cấp, và nếu dịch vụ bưu chính quyết định tái phân công các khu vực bưu chính, tất cả các địa chỉ bên trong sẽ đi theo. Ở đây, Địa chỉ là một ENTITY.

</template>
</Parallel>

<Parallel>
<template #en>

In software for an electric utility company, an address corresponds to a destination for the company's lines and service. If roommates each called to order electrical service, the company would need to realize it. Address is an ENTITY. Alternatively, the model could associate utility service with a "dwelling," an ENTITY with an attribute of address. Then Address would be a VALUE OBJECT.

</template>
<template #vi>

Trong phần mềm cho một công ty điện lực, địa chỉ tương ứng với điểm đến cho các đường dây và dịch vụ của công ty. Nếu các bạn cùng phòng mỗi người gọi điện để đặt dịch vụ điện, công ty sẽ cần nhận ra điều đó. Địa chỉ là một ENTITY. Ngoài ra, model có thể liên kết dịch vụ tiện ích với một "nhà ở," một ENTITY với thuộc tính địa chỉ. Thì Địa chỉ sẽ là một VALUE OBJECT.

</template>
</Parallel>

<Parallel>
<template #en>

objects across distributed systems or in database storage. Equally important, taking on artificial identities is misleading. It muddles the model, forcing all objects into the same mold.

</template>
<template #vi>

các đối tượng qua các hệ thống phân tán hoặc trong lưu trữ cơ sở dữ liệu. Quan trọng không kém, việc gán danh tính giả tạo gây hiểu lầm. Nó làm rối model, buộc tất cả các đối tượng vào cùng một khuôn mẫu.

</template>
</Parallel>

<Parallel>
<template #en>

Tracking the identity of ENTITIES is essential, but attaching identity to other objects can hurt system performance, add analytical work, and muddle the model by making all objects look the same.

</template>
<template #vi>

Theo dõi danh tính của ENTITY là thiết yếu, nhưng gắn danh tính vào các đối tượng khác có thể làm tổn hại hiệu năng hệ thống, thêm công việc phân tích và làm rối model bằng cách làm cho tất cả các đối tượng trông giống nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Software design is a constant battle with complexity. We must make distinctions so that special handling is applied only where necessary.

</template>
<template #vi>

Thiết kế phần mềm là một cuộc chiến không ngừng với sự phức tạp. Chúng ta phải tạo ra các phân biệt để xử lý đặc biệt chỉ được áp dụng khi cần thiết.

</template>
</Parallel>

<Parallel>
<template #en>

However, if we think of this category of object as just the absence of identity, we haven't added much to our toolbox or vocabulary. In fact, these objects have characteristics of their own and their own significance to the model. These are the objects that describe things.

</template>
<template #vi>

Tuy nhiên, nếu chúng ta nghĩ về loại đối tượng này chỉ là sự vắng mặt của danh tính, chúng ta chưa thêm nhiều vào bộ công cụ hay từ vựng của mình. Trên thực tế, những đối tượng này có các đặc điểm riêng và ý nghĩa riêng với model. Đây là những đối tượng mô tả sự vật.

</template>
</Parallel>

<Parallel>
<template #en>

An object that represents a descriptive aspect of the domain with no conceptual identity is called a VALUE OBJECT. VALUE OBJECTS are instantiated to represent elements of the design that we care about only for what they are, not who or which they are.

</template>
<template #vi>

Một đối tượng biểu diễn một khía cạnh mô tả của domain mà không có danh tính khái niệm được gọi là VALUE OBJECT. VALUE OBJECT được khởi tạo để biểu diễn các phần tử của thiết kế mà chúng ta quan tâm chỉ vì chúng là gì, không phải chúng là ai hay cái nào.

</template>
</Parallel>

<Parallel>
<template #en>

Colors are an example of VALUE OBJECTS that are provided in the base libraries of many modern development systems; so are strings and numbers. (You don't care which "4" you have or which "Q".) These basic examples are simple, but VALUE OBJECTS are not necessarily simple. For example, a color-mixing program might have a rich model in which enhanced color objects could be combined to produce other colors. These colors could have complex algorithms for collaborating to derive the new resulting VALUE OBJECT.

</template>
<template #vi>

Màu sắc là ví dụ về VALUE OBJECT được cung cấp trong các thư viện cơ sở của nhiều hệ thống phát triển hiện đại; cũng như chuỗi và số. (Bạn không quan tâm cái "4" nào bạn có hay cái "Q" nào.) Những ví dụ cơ bản này đơn giản, nhưng VALUE OBJECT không nhất thiết phải đơn giản. Ví dụ, một chương trình pha màu có thể có một model phong phú trong đó các đối tượng màu được cải tiến có thể được kết hợp để tạo ra các màu khác. Những màu này có thể có các thuật toán phức tạp để cộng tác dẫn xuất VALUE OBJECT kết quả mới.

</template>
</Parallel>

<Parallel>
<template #en>

A VALUE OBJECT can be an assemblage of other objects. In software for designing house plans, an object could be created for each window style. This "window style" could be incorporated into a "window" object, along with height and width, as well as rules governing how these attributes can be changed and combined. These windows are intricate VALUE OBJECTS made up of other VALUE OBJECTS. They in turn would be incorporated into larger elements of a plan, such as "wall" objects.

</template>
<template #vi>

Một VALUE OBJECT có thể là sự kết hợp của các đối tượng khác. Trong phần mềm thiết kế bản vẽ nhà, một đối tượng có thể được tạo ra cho mỗi kiểu cửa sổ. "Kiểu cửa sổ" này có thể được tích hợp vào đối tượng "cửa sổ", cùng với chiều cao và chiều rộng, cũng như các quy tắc quản lý cách các thuộc tính này có thể được thay đổi và kết hợp. Những cửa sổ này là các VALUE OBJECT phức tạp được tạo thành từ các VALUE OBJECT khác. Chúng lần lượt sẽ được tích hợp vào các yếu tố lớn hơn của một bản vẽ, chẳng hạn như các đối tượng "tường".

</template>
</Parallel>

<Parallel>
<template #en>

VALUE OBJECTS can even reference ENTITIES. For example, if I ask an online map service for a scenic driving route from San Francisco to Los Angeles, it might derive a Route object linking L.A. and San Francisco via the Pacific Coast Highway. That Route object would be a VALUE, even though the three objects it references (two cities and a highway) are all ENTITIES.

</template>
<template #vi>

VALUE OBJECT thậm chí có thể tham chiếu đến ENTITY. Ví dụ, nếu tôi yêu cầu một dịch vụ bản đồ trực tuyến cung cấp lộ trình lái xe đẹp từ San Francisco đến Los Angeles, nó có thể tạo ra một đối tượng Route liên kết L.A. và San Francisco qua Đường cao tốc Duyên hải Thái Bình Dương. Đối tượng Route đó sẽ là một VALUE, mặc dù ba đối tượng nó tham chiếu (hai thành phố và một đường cao tốc) đều là ENTITY.

</template>
</Parallel>

<Parallel>
<template #en>

VALUE OBJECTS are often passed as parameters in messages between objects. They are frequently transient, created for an operation and then discarded. VALUE OBJECTS are used as attributes of ENTITIES (and other VALUES). A person may be modeled as an ENTITY with an identity, but that person's name is a VALUE.

</template>
<template #vi>

VALUE OBJECT thường được truyền như tham số trong các thông điệp giữa các đối tượng. Chúng thường tạm thời, được tạo ra cho một thao tác rồi bị bỏ đi. VALUE OBJECT được dùng như các thuộc tính của ENTITY (và các VALUE khác). Một người có thể được mô hình hóa như một ENTITY với danh tính, nhưng tên của người đó là một VALUE.

</template>
</Parallel>

<Parallel>
<template #en>

When you care only about the attributes of an element of the model, classify it as a VALUE OBJECT. Make it express the meaning of the attributes it conveys and give it related functionality. Treat the VALUE OBJECT as immutable. Don't give it any identity and avoid the design complexities necessary to maintain ENTITIES.

</template>
<template #vi>

Khi bạn chỉ quan tâm đến các thuộc tính của một phần tử model, hãy phân loại nó là VALUE OBJECT. Làm cho nó biểu đạt ý nghĩa của các thuộc tính mà nó truyền tải và cung cấp cho nó các chức năng liên quan. Xử lý VALUE OBJECT như bất biến (immutable). Đừng cung cấp cho nó bất kỳ danh tính nào và tránh những phức tạp thiết kế cần thiết để duy trì ENTITY.

</template>
</Parallel>

<Parallel>
<template #en>

The attributes that make up a VALUE OBJECT should form a conceptual whole. 2 For example, street, city, and postal code shouldn't be separate attributes of a Person object. They are part of a single, whole address, which makes a simpler Person, and a more coherent VALUE OBJECT.

</template>
<template #vi>

Các thuộc tính tạo nên một VALUE OBJECT nên tạo thành một tổng thể khái niệm.<sup>2</sup> Ví dụ, đường phố, thành phố và mã bưu chính không nên là các thuộc tính riêng biệt của đối tượng Person. Chúng là một phần của một địa chỉ duy nhất, hoàn chỉnh, làm cho Person đơn giản hơn và VALUE OBJECT gắn kết hơn.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch05/misc-015.png" alt="illustration" />

<BiHeading anchor="value-objects-s1" en="Designing VALUE OBJECTS" vi="Thiết kế VALUE OBJECT" />

<Parallel>
<template #en>

We don't care which instance we have of a VALUE OBJECT. This lack of constraints gives us design freedom we can use to simplify the design or optimize performance. This involves making choices about copying, sharing, and immutability.

</template>
<template #vi>

Chúng ta không quan tâm thể hiện nào của VALUE OBJECT chúng ta có. Sự thiếu ràng buộc này mang lại cho chúng ta tự do thiết kế mà chúng ta có thể dùng để đơn giản hóa thiết kế hoặc tối ưu hóa hiệu năng. Điều này liên quan đến việc đưa ra các lựa chọn về sao chép, chia sẻ và tính bất biến.

</template>
</Parallel>

<Parallel>
<template #en>

2. The WHOLE VALUE pattern, by Ward Cunningham.

</template>
<template #vi>

2. Pattern WHOLE VALUE, của Ward Cunningham.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 5.6 A VALUE OBJECT can give information about an ENTITY. It should be conceptually whole.

</template>
<template #vi>

Hình 5.6 Một VALUE OBJECT có thể cung cấp thông tin về ENTITY. Nó nên là một tổng thể khái niệm.

</template>
</Parallel>

<Parallel>
<template #en>

If two people have the same name, that does not make them the same person, or make them interchangeable. But the object representing the name is interchangeable, because only the spelling of the name matters. A Name object can be copied from the first Person object to the second.

</template>
<template #vi>

Nếu hai người có cùng tên, điều đó không làm cho họ là cùng một người, hay làm cho họ có thể thay thế cho nhau. Nhưng đối tượng biểu diễn tên có thể thay thế, vì chỉ cách viết của tên mới quan trọng. Một đối tượng Name có thể được sao chép từ đối tượng Person đầu tiên sang đối tượng thứ hai.

</template>
</Parallel>

<Parallel>
<template #en>

In fact, the two Person objects might not need their own name instances. The same Name object could be shared between the two Person objects (each with a pointer to the same name instance) with no change in their behavior or identity. That is, their behavior will be correct until some change is made to the name of one person. Then the other person's name would change also! To protect against this, in order for an object to be shared safely, it must be immutable: it cannot be changed except by full replacement.

</template>
<template #vi>

Thực ra, hai đối tượng Person có thể không cần các thể hiện tên riêng của chúng. Cùng một đối tượng Name có thể được chia sẻ giữa hai đối tượng Person (mỗi cái với một con trỏ đến cùng thể hiện tên) mà không thay đổi hành vi hay danh tính của chúng. Nghĩa là, hành vi của chúng sẽ đúng cho đến khi có thay đổi nào đó được thực hiện đối với tên của một người. Thì tên của người kia cũng sẽ thay đổi! Để bảo vệ chống lại điều này, để một đối tượng được chia sẻ an toàn, nó phải là bất biến: nó không thể bị thay đổi trừ bằng cách thay thế hoàn toàn.

</template>
</Parallel>

<Parallel>
<template #en>

The same issues arise when an object passes one of its attributes to another object as an argument or return value. Anything could happen to the wandering object while it is out of control of its owner. The VALUE could be changed in a way that corrupts the owner, by violating the owner's invariants. This problem is avoided either by making the passed object immutable, or by passing a copy.

</template>
<template #vi>

Những vấn đề tương tự phát sinh khi một đối tượng truyền một trong các thuộc tính của nó cho đối tượng khác như đối số hoặc giá trị trả về. Bất cứ điều gì cũng có thể xảy ra với đối tượng lưu lạc trong khi nó nằm ngoài sự kiểm soát của chủ sở hữu. VALUE có thể bị thay đổi theo cách làm hỏng chủ sở hữu, bằng cách vi phạm các bất biến của chủ sở hữu. Vấn đề này được tránh hoặc bằng cách làm cho đối tượng được truyền là bất biến, hoặc bằng cách truyền một bản sao.

</template>
</Parallel>

<Parallel>
<template #en>

Creating extra options for performance tuning can be important because VALUE OBJECTS tend to be numerous. The example of the house design software hints at this. If each electrical outlet is a separate VALUE OBJECT, there might be a hundred of them in a single version of a single house plan. But if all outlets are considered interchangeable, we could share just one instance of an outlet and point to it a hundred times (an example of FLYWEIGHT [Gamma et al. 1995]). In large systems, this kind of effect can be multiplied by thousands, and such an optimization can make the difference between a usable system and one that slows to a crawl, choked on millions of redundant objects. This is just one example of an optimization trick that is not available for ENTITIES.

</template>
<template #vi>

Tạo các tùy chọn bổ sung để điều chỉnh hiệu năng có thể quan trọng vì VALUE OBJECT có xu hướng nhiều về số lượng. Ví dụ về phần mềm thiết kế nhà gợi ý điều này. Nếu mỗi ổ cắm điện là một VALUE OBJECT riêng biệt, có thể có hàng trăm trong số đó trong một phiên bản của một bản vẽ nhà. Nhưng nếu tất cả các ổ cắm được coi là có thể thay thế, chúng ta có thể chia sẻ chỉ một thể hiện của ổ cắm và trỏ đến nó một trăm lần (một ví dụ về FLYWEIGHT [Gamma et al. 1995]). Trong các hệ thống lớn, loại hiệu ứng này có thể được nhân lên hàng nghìn lần, và tối ưu hóa như vậy có thể tạo nên sự khác biệt giữa một hệ thống có thể sử dụng và một hệ thống chậm đến mức bò, bị nghẹt thở bởi hàng triệu đối tượng dư thừa. Đây chỉ là một ví dụ về mẹo tối ưu hóa không có sẵn cho ENTITY.

</template>
</Parallel>

<Parallel>
<template #en>

The economy of copying versus sharing depends on the implementation environment. Although copies may clog the system with huge numbers of objects, sharing can slow down a distributed system. When a copy is passed between two machines, a single message is sent and the copy lives independently on the receiving machine. But if a single instance is being shared, only a reference is passed, requiring a message back to the object for each interaction.

</template>
<template #vi>

Tính kinh tế của việc sao chép so với chia sẻ phụ thuộc vào môi trường cài đặt. Mặc dù các bản sao có thể làm tắc nghẽn hệ thống với số lượng lớn các đối tượng, chia sẻ có thể làm chậm hệ thống phân tán. Khi một bản sao được truyền giữa hai máy, một thông điệp duy nhất được gửi và bản sao tồn tại độc lập trên máy nhận. Nhưng nếu một thể hiện duy nhất đang được chia sẻ, chỉ có một tham chiếu được truyền, yêu cầu một thông điệp trở lại đối tượng cho mỗi tương tác.

</template>
</Parallel>

<Parallel>
<template #en>

Sharing is best restricted to those cases in which it is most valuable and least troublesome:

</template>
<template #vi>

Chia sẻ tốt nhất nên được giới hạn ở những trường hợp trong đó nó có giá trị nhất và ít rắc rối nhất:

</template>
</Parallel>

<Parallel>
<template #en>

- When saving space or object count in the database is critical
- When communication overhead is low (such as in a centralized server)
- When the shared object is strictly immutable

</template>
<template #vi>

- Khi tiết kiệm không gian hoặc số lượng đối tượng trong cơ sở dữ liệu là quan trọng
- Khi chi phí giao tiếp thấp (chẳng hạn như trong máy chủ tập trung)
- Khi đối tượng được chia sẻ hoàn toàn bất biến

</template>
</Parallel>

<Parallel>
<template #en>

Immutability of an attribute or an object can be declared in some languages and environments but not in others. Such features help communicate the design decision, but they are not essential. Many of the distinctions we are making in the model cannot be explicitly declared in the implementation with most current tools and programming languages. You can't declare ENTITIES, for example, and then have an identity operation automatically enforced. But the lack of direct language support for a conceptual distinction does not mean that the distinction is not useful. It just means that more discipline is needed to maintain the rules that will be only implicit in the implementation. This can be reinforced with naming conventions, selective documentation, and lots of discussion.

</template>
<template #vi>

Tính bất biến của một thuộc tính hoặc đối tượng có thể được khai báo trong một số ngôn ngữ và môi trường nhưng không phải trong tất cả. Các tính năng như vậy giúp truyền đạt quyết định thiết kế, nhưng chúng không thiết yếu. Nhiều phân biệt mà chúng ta đang thực hiện trong model không thể được khai báo rõ ràng trong cài đặt với hầu hết các công cụ và ngôn ngữ lập trình hiện tại. Bạn không thể khai báo ENTITY, ví dụ, và sau đó có một thao tác danh tính được tự động thực thi. Nhưng sự thiếu hỗ trợ ngôn ngữ trực tiếp cho một sự phân biệt khái niệm không có nghĩa là sự phân biệt không hữu ích. Nó chỉ có nghĩa là cần nhiều kỷ luật hơn để duy trì các quy tắc sẽ chỉ được ngụ ý trong cài đặt. Điều này có thể được củng cố bằng các quy ước đặt tên, tài liệu có chọn lọc và nhiều thảo luận.

</template>
</Parallel>

<Parallel>
<template #en>

As long as a VALUE OBJECT is immutable, change management is simple-there isn't any change except full replacement. Immutable objects can be freely shared, as in the electrical outlet example. If garbage collection is reliable, deletion is just a matter of dropping all references to the object. When a VALUE OBJECT is designated immutable in the design, developers are free to make decisions about issues such as copying and sharing on a purely technical basis, secure in the knowledge that the application does not rely on particular instances of the objects.

</template>
<template #vi>

Miễn là VALUE OBJECT là bất biến, quản lý thay đổi rất đơn giản — không có bất kỳ thay đổi nào ngoại trừ thay thế hoàn toàn. Các đối tượng bất biến có thể được chia sẻ tự do, như trong ví dụ ổ cắm điện. Nếu thu gom rác đáng tin cậy, xóa chỉ là vấn đề bỏ tất cả các tham chiếu đến đối tượng. Khi một VALUE OBJECT được chỉ định là bất biến trong thiết kế, lập trình viên có thể tự do đưa ra các quyết định về các vấn đề như sao chép và chia sẻ trên cơ sở thuần kỹ thuật, an toàn với sự hiểu biết rằng ứng dụng không phụ thuộc vào các thể hiện cụ thể của đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

Defining VALUE OBJECTS and designating them as immutable is a case of following a general rule: Avoiding unnecessary constraints in a model leaves developers free to do purely technical performance tuning. Explicitly defining the essential constraints lets developers tweak the design while keeping safe from changing meaningful behavior. Such design tweaks are often very specific to the technology in use on a particular project.

</template>
<template #vi>

Định nghĩa VALUE OBJECT và chỉ định chúng là bất biến là trường hợp tuân theo một quy tắc chung: Tránh các ràng buộc không cần thiết trong model để lập trình viên tự do thực hiện điều chỉnh hiệu năng thuần kỹ thuật. Định nghĩa rõ ràng các ràng buộc thiết yếu cho phép lập trình viên điều chỉnh thiết kế trong khi vẫn an toàn khỏi việc thay đổi hành vi có ý nghĩa. Những điều chỉnh thiết kế như vậy thường rất cụ thể với công nghệ được sử dụng trong một dự án cụ thể.

</template>
</Parallel>

<BiHeading anchor="value-objects-s2" en="Special Cases: When to Allow Mutability" vi="Trường hợp đặc biệt: Khi nào cho phép thay đổi" />

<Parallel>
<template #en>

Immutability is a great simplifier in an implementation, making sharing and reference passing safe. It is also consistent with the meaning of a value. If the value of an attribute changes, you use a different VALUE OBJECT, rather than modifying the existing one. Even so, there are cases when performance considerations will favor allowing a VALUE OBJECT to be mutable. These factors would weigh in favor of a mutable implementation:

</template>
<template #vi>

Tính bất biến là một yếu tố đơn giản hóa tuyệt vời trong cài đặt, làm cho việc chia sẻ và truyền tham chiếu an toàn. Nó cũng nhất quán với ý nghĩa của một giá trị. Nếu giá trị của một thuộc tính thay đổi, bạn dùng một VALUE OBJECT khác, thay vì sửa đổi cái hiện có. Dù vậy, có những trường hợp các cân nhắc hiệu năng sẽ ủng hộ việc cho phép VALUE OBJECT được thay đổi. Các yếu tố này sẽ ủng hộ một cài đặt có thể thay đổi:

</template>
</Parallel>

<Parallel>
<template #en>

- If the VALUE changes frequently
- If object creation or deletion is expensive
- If replacement (rather than modification) will disturb clustering (as discussed in the previous example)
- If there is not much sharing of VALUES, or if such sharing is forgone to improve clustering or for some other technical reason

</template>
<template #vi>

- Nếu VALUE thay đổi thường xuyên
- Nếu tạo hoặc xóa đối tượng là tốn kém
- Nếu việc thay thế (thay vì sửa đổi) sẽ làm rối loạn phân cụm (như đã thảo luận trong ví dụ trước)
- Nếu không có nhiều chia sẻ VALUE, hoặc nếu việc chia sẻ như vậy bị từ bỏ để cải thiện phân cụm hoặc vì một lý do kỹ thuật khác

</template>
</Parallel>

<Parallel>
<template #en>

Just to reiterate: If a VALUE's implementation is to be mutable, then it must not be shared. Whether you will be sharing or not, design VALUE OBJECTS as immutable when you can.

</template>
<template #vi>

Chỉ để nhắc lại: Nếu cài đặt của một VALUE là có thể thay đổi, thì nó không được chia sẻ. Dù bạn có chia sẻ hay không, hãy thiết kế VALUE OBJECT là bất biến khi có thể.

</template>
</Parallel>

<BiHeading anchor="value-objects-s3" en="Example" vi="Ví dụ" />

<BiHeading anchor="value-objects-s4" en="Tuning a Database with VALUE OBJECTS" vi="Điều chỉnh cơ sở dữ liệu với VALUE OBJECT" />

<Parallel>
<template #en>

Databases, at the lowest level, have to place data in a physical location on a disk, and it takes time for physical parts to move around and read that data. Sophisticated databases attempt to cluster these physical addresses so that related data can be fetched from the disk in a single physical operation.

</template>
<template #vi>

Cơ sở dữ liệu, ở cấp thấp nhất, phải đặt dữ liệu ở một vị trí vật lý trên đĩa, và mất thời gian để các bộ phận vật lý di chuyển và đọc dữ liệu đó. Các cơ sở dữ liệu tinh vi cố gắng phân cụm các địa chỉ vật lý này để dữ liệu liên quan có thể được lấy từ đĩa trong một thao tác vật lý duy nhất.

</template>
</Parallel>

<Parallel>
<template #en>

If an object is referenced by many other objects, some of those objects will not be located nearby (on the same page), requiring an additional physical operation to get the data. By making a copy, rather than sharing a reference to the same instance, a VALUE OBJECT that is acting as an attribute of many ENTITIES can be stored on the same page as each ENTITY that uses it. This technique of storing multiple copies of the same data is called denormalization and is often used when access time is more critical than storage space or simplicity of maintenance.

</template>
<template #vi>

Nếu một đối tượng được tham chiếu bởi nhiều đối tượng khác, một số trong số đó sẽ không nằm gần (trên cùng một trang), yêu cầu một thao tác vật lý bổ sung để lấy dữ liệu. Bằng cách tạo một bản sao, thay vì chia sẻ một tham chiếu đến cùng thể hiện, một VALUE OBJECT đang hoạt động như một thuộc tính của nhiều ENTITY có thể được lưu trữ trên cùng trang với mỗi ENTITY sử dụng nó. Kỹ thuật lưu trữ nhiều bản sao của cùng một dữ liệu này được gọi là phi chuẩn hóa (denormalization) và thường được sử dụng khi thời gian truy cập quan trọng hơn không gian lưu trữ hay tính đơn giản của bảo trì.

</template>
</Parallel>

<Parallel>
<template #en>

In a relational database, you might want to put a particular VALUE in the table of the ENTITY that owns it, rather than creating an association to a separate table. In a distributed system, holding a reference to a VALUE OBJECT on another server will probably make for slow responses to messages; instead, a copy of the whole object should be passed to the other server. We can freely make these copies because we are dealing with VALUE OBJECTS.

</template>
<template #vi>

Trong cơ sở dữ liệu quan hệ, bạn có thể muốn đặt một VALUE cụ thể trong bảng của ENTITY sở hữu nó, thay vì tạo một association đến một bảng riêng biệt. Trong hệ thống phân tán, giữ tham chiếu đến VALUE OBJECT trên một máy chủ khác có thể khiến phản hồi chậm đối với các thông điệp; thay vào đó, một bản sao của toàn bộ đối tượng nên được truyền đến máy chủ khác. Chúng ta có thể tự do tạo những bản sao này vì chúng ta đang xử lý VALUE OBJECT.

</template>
</Parallel>

<BiHeading anchor="value-objects-s5" en="Designing Associations That Involve VALUE OBJECTS" vi="Thiết kế quan hệ kết hợp với VALUE OBJECT" />

<Parallel>
<template #en>

Most of the earlier discussion of associations applies to ENTITIES and VALUE OBJECTS alike. The fewer and simpler the associations in the model, the better.

</template>
<template #vi>

Hầu hết thảo luận trước đó về association áp dụng cho cả ENTITY và VALUE OBJECT. Càng ít và đơn giản các association trong model, càng tốt.

</template>
</Parallel>

<Parallel>
<template #en>

But, while bidirectional associations between ENTITIES may be hard to maintain, bidirectional associations between two VALUE OBJECTS just make no sense. Without identity, it is meaningless to say that an object points back to the same VALUE OBJECT that points to it. The most you could say is that it points to an object that is equal to the one pointing to it, but you would have to enforce that invariant somewhere. And although you could do so, and set up pointers going both ways, it is hard to think of examples where such an arrangement would be useful. Try to completely eliminate bidirectional associations between VALUE OBJECTS. If in the end such associations seem necessary in your model, rethink the decision to declare the object a VALUE OBJECT in the first place. Maybe it has an identity that hasn't been explicitly recognized yet.

</template>
<template #vi>

Nhưng trong khi các association hai chiều giữa các ENTITY có thể khó bảo trì, các association hai chiều giữa hai VALUE OBJECT hoàn toàn không có ý nghĩa. Không có danh tính, không có ý nghĩa gì khi nói rằng một đối tượng trỏ ngược lại cùng VALUE OBJECT đang trỏ đến nó. Nhiều nhất bạn có thể nói là nó trỏ đến một đối tượng bằng với cái đang trỏ đến nó, nhưng bạn sẽ phải thực thi bất biến đó ở đâu đó. Và mặc dù bạn có thể làm vậy, và thiết lập các con trỏ cả hai chiều, khó nghĩ ra các ví dụ mà sự sắp xếp như vậy sẽ hữu ích. Cố gắng loại bỏ hoàn toàn các association hai chiều giữa VALUE OBJECT. Nếu cuối cùng các association như vậy có vẻ cần thiết trong model của bạn, hãy suy nghĩ lại quyết định khai báo đối tượng là VALUE OBJECT ngay từ đầu. Có lẽ nó có một danh tính chưa được nhận ra rõ ràng.

</template>
</Parallel>

<Parallel>
<template #en>

ENTITIES and VALUE OBJECTS are the main elements of conventional object models, but pragmatic designers have come to use one other element, SERVICES. . . .

</template>
<template #vi>

ENTITY và VALUE OBJECT là các phần tử chính của các object model thông thường, nhưng các nhà thiết kế thực dụng đã bắt đầu sử dụng thêm một phần tử khác, SERVICE. . . .

</template>
</Parallel>
