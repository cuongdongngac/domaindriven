---
title: "REPOSITORIES"
description: "Repository — kho truy xuất đối tượng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Factory — nhà máy tạo đối tượng</span><span class=\"nav-en\">FACTORIES</span></span>"
  link: "/ch06/factories"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế đối tượng cho CSDL quan hệ</span><span class=\"nav-en\">Designing Objects for Relational Databases</span></span>"
  link: "/ch06/designing-objects-for-relational-databases"
---

<BiHeading anchor="repositories" en="REPOSITORIES" vi="Repository — kho truy xuất đối tượng" />

<img class="fig-inline" src="/figs/ch06/misc-023.png" alt="illustration" />

<Parallel>
<template #en>

Associations allow us to find an object based on its relationship to another. But we must have a starting point for a traversal to an ENTITY or VALUE in the middle of its life cycle.

</template>
<template #vi>

Các liên kết cho phép chúng ta tìm một đối tượng dựa trên quan hệ của nó với một đối tượng khác. Nhưng chúng ta phải có một điểm khởi đầu để duyệt đến một ENTITY hoặc VALUE đang ở giữa vòng đời của nó.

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

To do anything with an object, you have to hold a reference to it. How do you get that reference? One way is to create the object, as the creation operation will return a reference to the new object. A second way is to traverse an association. You start with an object you already know and ask it for an associated object. Any object-oriented program is going to do a lot of this, and these links give object models much of their expressive power. But you have to get that first object.

</template>
<template #vi>

Để làm bất cứ điều gì với một đối tượng, bạn phải nắm giữ một tham chiếu đến nó. Làm thế nào để lấy được tham chiếu đó? Một cách là tạo ra đối tượng, vì thao tác tạo sẽ trả về tham chiếu đến đối tượng mới. Cách thứ hai là duyệt qua một liên kết. Bạn bắt đầu từ một đối tượng đã biết và yêu cầu nó cung cấp đối tượng liên quan. Bất kỳ chương trình hướng đối tượng nào cũng sẽ làm rất nhiều việc như vậy, và những liên kết này mang lại phần lớn sức mạnh biểu đạt cho object model. Nhưng bạn vẫn phải lấy được cái đối tượng đầu tiên đó.

</template>
</Parallel>

<Parallel>
<template #en>

I actually encountered a project once in which the team was attempting, in an enthusiastic embrace of MODEL-DRIVEN DESIGN, to do all object access by creation or traversal! Their objects resided in an object database, and they reasoned that existing conceptual relationships would provide all necessary associations. They needed only to analyze them enough, making their entire domain model cohesive. This self-imposed limitation forced them to create just the kind of endless tangle that we have been trying to avert over the last few chapters, with careful implementation of ENTITIES and application of AGGREGATES. The team members didn't stick with this strategy long, but they never replaced it with another coherent approach. They cobbled together ad hoc solutions and became less ambitious.

</template>
<template #vi>

Tôi thực sự đã gặp một dự án mà nhóm phát triển, trong niềm hứng khởi với thiết kế hướng mô hình (model-driven design), đã cố gắng thực hiện mọi truy cập đối tượng chỉ bằng cách tạo mới hoặc duyệt qua liên kết! Các đối tượng của họ nằm trong một object database, và họ lập luận rằng các mối quan hệ khái niệm hiện có sẽ cung cấp tất cả các liên kết cần thiết. Họ chỉ cần phân tích chúng đủ kỹ, làm cho toàn bộ domain model trở nên gắn kết. Giới hạn tự áp đặt này buộc họ tạo ra đúng loại mớ rối rắm vô tận mà chúng ta đã cố gắng ngăn chặn trong vài chương qua, với việc triển khai cẩn thận ENTITY và áp dụng AGGREGATE. Các thành viên trong nhóm không duy trì chiến lược này lâu, nhưng họ cũng không thay thế nó bằng một cách tiếp cận mạch lạc nào khác. Họ vá víu bằng các giải pháp tạm thời và bắt đầu thiếu tham vọng hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Few would even think of this approach, much less be tempted by it, because they store most of their objects in relational databases. This storage technology makes it natural to use the third way of getting a reference: Execute a query to find the object in a database based on its attributes, or find the constituents of an object and then reconstitute it.

</template>
<template #vi>

Ít ai thậm chí nghĩ đến cách tiếp cận này, chứ chưa nói đến bị cám dỗ bởi nó, bởi vì họ lưu trữ hầu hết đối tượng trong cơ sở dữ liệu quan hệ. Công nghệ lưu trữ này khiến việc dùng cách thứ ba để lấy tham chiếu trở nên tự nhiên hơn: thực thi một truy vấn để tìm đối tượng trong cơ sở dữ liệu dựa trên các thuộc tính của nó, hoặc tìm các thành phần cấu tạo nên đối tượng rồi tái tạo lại.

</template>
</Parallel>

<Parallel>
<template #en>

A database search is globally accessible and makes it possible to go directly to any object. There is no need for all objects to be interconnected, which allows us to keep the web of objects manageable. Whether to provide a traversal or depend on a search becomes a design decision, trading off the decoupling of the search against the cohesiveness of the association. Should the Customer object hold a collection of all the Orders placed? Or should the Orders be found in the database, with a search on the Customer ID field? The right combination of search and association makes the design comprehensible.

</template>
<template #vi>

Tìm kiếm cơ sở dữ liệu có thể truy cập toàn cục và cho phép đi thẳng đến bất kỳ đối tượng nào. Không cần tất cả các đối tượng phải kết nối với nhau, điều này giúp chúng ta giữ cho mạng lưới đối tượng có thể quản lý được. Việc cung cấp duyệt qua liên kết hay dựa vào tìm kiếm trở thành một quyết định thiết kế, đánh đổi giữa tính tách biệt của tìm kiếm với tính gắn kết của liên kết. Đối tượng Customer có nên giữ một tập hợp tất cả các Order đã đặt không? Hay nên tìm các Order trong cơ sở dữ liệu với tìm kiếm theo trường Customer ID? Sự kết hợp đúng đắn giữa tìm kiếm và liên kết giúp cho thiết kế dễ hiểu.

</template>
</Parallel>

<Parallel>
<template #en>

Unfortunately, developers don't usually get to think much about such design subtleties, because they are swimming in the sea of mechanisms needed to pull off the trick of storing an object and bringing it back-and eventually removing it from storage.

</template>
<template #vi>

Thật không may, lập trình viên thường không có nhiều cơ hội suy nghĩ về những tinh tế thiết kế như vậy, bởi vì họ đang bơi trong biển các cơ chế cần thiết để thực hiện thủ thuật lưu trữ một đối tượng và lấy nó trở lại — và cuối cùng là xóa nó khỏi bộ lưu trữ.

</template>
</Parallel>

<Parallel>
<template #en>

Now from a technical point of view, retrieval of a stored object is really a subset of creation, because the data from the database is used to assemble new objects. Indeed, the code that usually has to be written makes it hard to forget this reality. But conceptually, this is the middle of the life cycle of an ENTITY. A Customer object does not represent a new customer just because we stored it in a database and retrieved it. To keep this distinction in mind, I refer to the creation of an instance from stored data as reconstitution.

</template>
<template #vi>

Nhìn từ góc độ kỹ thuật, việc truy xuất một đối tượng đã lưu thực ra là một tập con của việc tạo mới, bởi vì dữ liệu từ cơ sở dữ liệu được dùng để lắp ráp các đối tượng mới. Thực vậy, code thường phải viết khiến rất khó quên thực tế này. Nhưng về mặt khái niệm, đây là giữa vòng đời của một ENTITY. Đối tượng Customer không đại diện cho một khách hàng mới chỉ vì chúng ta đã lưu nó vào cơ sở dữ liệu và truy xuất lại. Để ghi nhớ sự phân biệt này, tôi gọi việc tạo một instance từ dữ liệu đã lưu là *tái tạo* (reconstitution).

</template>
</Parallel>

<Parallel>
<template #en>

The goal of domain-driven design is to create better software by focusing on a model of the domain rather than the technology. By the time a developer has constructed an SQL query, passed it to a query service in the infrastructure layer, obtained a result set of table rows, pulled the necessary information out, and passed it to a constructor or FACTORY, the model focus is gone. It becomes natural to think of the objects as containers for the data that the queries provide, and the whole design shifts toward a data-processing style. The details of the technology vary, but the problem remains that the client is dealing with technology, rather than model concepts. Infrastructure such as METADATA MAPPING LAYERS (Fowler 2003) help a great deal, by making easier the conversion of the query result into objects, but the developer is still thinking about technical mechanisms, not the domain. Worse, as client code uses the database directly, developers are tempted to bypass model features such as AGGREGATES, or even object encapsulation, instead directly taking and manipulating the data they need. More and more domain rules become embedded in query code or simply lost. Object databases do eliminate the conversion problem, but search mechanisms are usually still mechanistic, and developers are still tempted to grab whatever objects they want.

</template>
<template #vi>

Mục tiêu của domain-driven design là tạo ra phần mềm tốt hơn bằng cách tập trung vào model của domain thay vì công nghệ. Vào lúc một lập trình viên đã xây dựng một truy vấn SQL, truyền nó đến một dịch vụ truy vấn trong tầng hạ tầng, lấy ra một tập hợp kết quả gồm các hàng bảng, trích xuất thông tin cần thiết, rồi truyền nó vào một constructor hoặc FACTORY — thì sự tập trung vào model đã biến mất. Việc nghĩ đến các đối tượng như những thùng chứa dữ liệu mà các truy vấn cung cấp trở nên tự nhiên hơn, và toàn bộ thiết kế chuyển dần sang phong cách xử lý dữ liệu. Chi tiết công nghệ có thể khác nhau, nhưng vấn đề vẫn là client đang xử lý công nghệ chứ không phải các khái niệm model. Hạ tầng như METADATA MAPPING LAYERS (Fowler 2003) giúp ích rất nhiều, bằng cách làm đơn giản hóa việc chuyển đổi kết quả truy vấn thành đối tượng, nhưng lập trình viên vẫn đang nghĩ về các cơ chế kỹ thuật chứ không phải về domain. Tệ hơn, khi code client dùng cơ sở dữ liệu trực tiếp, lập trình viên bị cám dỗ bỏ qua các tính năng của model như AGGREGATE, hoặc thậm chí tính đóng gói của đối tượng, thay vào đó trực tiếp lấy và thao tác dữ liệu họ cần. Ngày càng nhiều quy tắc domain được nhúng vào code truy vấn hoặc đơn giản là bị mất đi. Object database có loại bỏ được vấn đề chuyển đổi, nhưng các cơ chế tìm kiếm thường vẫn còn mang tính máy móc, và lập trình viên vẫn bị cám dỗ lấy bất cứ đối tượng nào họ muốn.

</template>
</Parallel>

<Parallel>
<template #en>

A client needs a practical means of acquiring references to preexisting domain objects. If the infrastructure makes it easy to do so, the developers of the client may add more traversable associations, muddling the model. On the other hand, they may use queries to pull the exact data they need from the database, or to pull a few specific objects rather than navigating from AGGREGATE roots. Domain logic moves into queries and client code, and the ENTITIES and VALUE OBJECTS become mere data containers. The sheer technical complexity of applying most database access infrastructure quickly swamps the client code, which leads developers to dumb down the domain layer, which makes the model irrelevant.

</template>
<template #vi>

Client cần một phương tiện thực tế để có được tham chiếu đến các domain object đã tồn tại. Nếu hạ tầng làm cho điều đó dễ dàng, các lập trình viên của client có thể thêm nhiều liên kết có thể duyệt hơn, làm rối model. Mặt khác, họ có thể dùng các truy vấn để lấy chính xác dữ liệu họ cần từ cơ sở dữ liệu, hoặc lấy một vài đối tượng cụ thể thay vì điều hướng từ các root AGGREGATE. Logic domain chuyển vào các truy vấn và code client, trong khi các ENTITY và VALUE OBJECT chỉ còn là những thùng chứa dữ liệu. Độ phức tạp kỹ thuật thuần túy của việc áp dụng hầu hết hạ tầng truy cập cơ sở dữ liệu nhanh chóng nhấn chìm code client, khiến lập trình viên giản lược tầng domain, và làm cho model trở nên vô nghĩa.

</template>
</Parallel>

<Parallel>
<template #en>

Drawing on the design principles discussed so far, we can reduce the scope of the object access problem somewhat, assuming that we find a method of access that keeps the model focus sharp enough to employ those principles. For starters, we need not concern ourselves with transient objects. Transients (typically VALUE OBJECTS) live brief lives, used in the client operation that created them and then discarded. We also need no query access for persistent objects that are more convenient to find by traversal. For example, the address of a person could be requested from the Person object. And most important, any object internal to an AGGREGATE is prohibited from access except by traversal from the root.

</template>
<template #vi>

Dựa trên các nguyên tắc thiết kế đã thảo luận đến nay, chúng ta có thể thu hẹp phần nào phạm vi của vấn đề truy cập đối tượng, với điều kiện tìm được một phương pháp truy cập giữ cho sự tập trung vào model đủ sắc bén để áp dụng các nguyên tắc đó. Đầu tiên, không cần quan tâm đến các đối tượng tạm thời. Các đối tượng tạm thời (thường là VALUE OBJECT) có vòng đời ngắn, được dùng trong thao tác của client tạo ra chúng rồi bị loại bỏ. Chúng ta cũng không cần truy cập truy vấn cho các đối tượng bền vững mà tiện hơn khi tìm bằng cách duyệt qua liên kết. Ví dụ, địa chỉ của một người có thể được yêu cầu từ đối tượng Person. Và quan trọng nhất, bất kỳ đối tượng nào nằm bên trong một AGGREGATE đều bị cấm truy cập trực tiếp — chỉ được phép thông qua duyệt từ root.

</template>
</Parallel>

<Parallel>
<template #en>

Persistent VALUE OBJECTS are usually found by traversal from some ENTITY that acts as the root of the AGGREGATE that encapsulates them. In fact, a global search access to a VALUE is often meaningless, because finding a VALUE by its properties would be equivalent to creating a new instance with those properties. There are exceptions, though. For example, when I am planning travel online, I sometimes save a few prospective itineraries and return later to select one to book. Those itineraries are VALUES (if there were two made up of the same flights, I would not care which was which), but they have been associated with my user name and retrieved for me intact. Another case would be an "enumeration," when a type has a strictly limited, predetermined set of possible values. Global access to VALUE OBJECTS is much less common than for ENTITIES, though, and if you find you need to search the database for a preexisting VALUE, it is worth considering the possibility that you've really got an ENTITY whose identity you haven't recognized.

</template>
<template #vi>

Các VALUE OBJECT bền vững thường được tìm thấy bằng cách duyệt từ một ENTITY đóng vai trò root của AGGREGATE bao gồm chúng. Thực tế, truy cập tìm kiếm toàn cục đến một VALUE thường vô nghĩa, bởi vì tìm một VALUE theo các thuộc tính của nó tương đương với việc tạo một instance mới với những thuộc tính đó. Dù vậy vẫn có ngoại lệ. Ví dụ, khi lên kế hoạch du lịch trực tuyến, tôi đôi khi lưu lại một vài hành trình dự kiến và quay lại sau để chọn một cái để đặt. Những hành trình đó là VALUE (nếu có hai hành trình cùng chuyến bay, tôi không quan tâm cái nào là cái nào), nhưng chúng đã được liên kết với tên người dùng của tôi và được truy xuất nguyên vẹn. Một trường hợp khác là "kiểu liệt kê" (enumeration), khi một kiểu có tập hợp các giá trị có thể có được xác định trước và giới hạn chặt chẽ. Tuy nhiên, truy cập toàn cục đến VALUE OBJECT ít phổ biến hơn nhiều so với ENTITY, và nếu bạn thấy mình cần tìm kiếm cơ sở dữ liệu để tìm một VALUE đã tồn tại, hãy cân nhắc khả năng rằng bạn thực sự đang có một ENTITY mà bạn chưa nhận ra danh tính của nó.

</template>
</Parallel>

<Parallel>
<template #en>

From this discussion, it is clear that most objects should not be accessed by a global search. It would be nice for the design to communicate those that do.

</template>
<template #vi>

Từ cuộc thảo luận này, rõ ràng là hầu hết các đối tượng không nên được truy cập bằng tìm kiếm toàn cục. Sẽ rất tốt nếu thiết kế có thể truyền đạt rõ những đối tượng nào thì được.

</template>
</Parallel>

<Parallel>
<template #en>

Now the problem can be restated more precisely.

</template>
<template #vi>

Bây giờ vấn đề có thể được phát biểu lại chính xác hơn.

</template>
</Parallel>

<Parallel>
<template #en>

A subset of persistent objects must be globally accessible through a search based on object attributes. Such access is needed for the roots of AGGREGATES that are not convenient to reach by traversal. They are usually ENTITIES, sometimes VALUE OBJECTS with complex internal structure, and sometimes enumerated VALUES. Providing access to other objects muddies important distinctions. Free database queries can actually breach the encapsulation of domain objects and AGGREGATES. Exposure of technical infrastructure and database access mechanisms complicates the client and obscures the MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Một tập con các đối tượng bền vững phải có thể truy cập toàn cục thông qua tìm kiếm dựa trên các thuộc tính đối tượng. Loại truy cập này cần thiết cho các root của AGGREGATE mà không thuận tiện để đến bằng cách duyệt. Chúng thường là ENTITY, đôi khi là VALUE OBJECT có cấu trúc nội bộ phức tạp, và đôi khi là các giá trị kiểu liệt kê. Cung cấp truy cập đến các đối tượng khác làm mờ đi các phân biệt quan trọng. Các truy vấn cơ sở dữ liệu tự do thực ra có thể phá vỡ tính đóng gói của domain object và AGGREGATE. Việc lộ ra hạ tầng kỹ thuật và các cơ chế truy cập cơ sở dữ liệu làm phức tạp client và che khuất thiết kế hướng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

There is a raft of techniques for dealing with the technical challenges of database access. Examples include encapsulating SQL into QUERY OBJECTS or translating between objects and tables with METADATA MAPPING LAYERS (Fowler 2003). FACTORIES can help reconstitute stored objects (as discussed later in this chapter). These and many other techniques help keep a lid on complexity.

</template>
<template #vi>

Có rất nhiều kỹ thuật để xử lý các thách thức kỹ thuật của việc truy cập cơ sở dữ liệu. Ví dụ bao gồm đóng gói SQL vào QUERY OBJECT hoặc dịch giữa đối tượng và bảng bằng METADATA MAPPING LAYER (Fowler 2003). FACTORY có thể giúp tái tạo các đối tượng đã lưu (như đã thảo luận ở phần sau của chương này). Những kỹ thuật này và nhiều kỹ thuật khác giúp kiềm chế độ phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

But even so, take note of what has been lost. We are no longer thinking about concepts in our domain model. Our code will not be communicating about the business; it will be manipulating the technology of data retrieval. The REPOSITORY pattern is a simple conceptual framework to encapsulate those solutions and bring back our model focus.

</template>
<template #vi>

Nhưng dù vậy, hãy chú ý đến những gì đã mất đi. Chúng ta không còn suy nghĩ về các khái niệm trong domain model nữa. Code của chúng ta sẽ không còn truyền đạt về nghiệp vụ; nó sẽ thao tác với công nghệ truy xuất dữ liệu. Pattern REPOSITORY là một khung khái niệm đơn giản để đóng gói những giải pháp đó và đưa sự tập trung vào model trở lại.

</template>
</Parallel>

<Parallel>
<template #en>

A REPOSITORY represents all objects of a certain type as a conceptual set (usually emulated). It acts like a collection, except with more elaborate querying capability. Objects of the appropriate type are added and removed, and the machinery behind the REPOSITORY inserts them or deletes them from the database. This definition gathers a cohesive set of responsibilities for providing access to the roots of AGGREGATES from early life cycle through the end.

</template>
<template #vi>

REPOSITORY biểu diễn tất cả các đối tượng của một kiểu nhất định như một tập hợp khái niệm (thường được mô phỏng). Nó hoạt động như một collection, nhưng với khả năng truy vấn tinh vi hơn. Các đối tượng có kiểu phù hợp được thêm vào và xóa đi, và cơ chế phía sau REPOSITORY sẽ chèn hoặc xóa chúng khỏi cơ sở dữ liệu. Định nghĩa này tập hợp một bộ trách nhiệm gắn kết để cung cấp quyền truy cập đến các root của AGGREGATE suốt từ giai đoạn đầu vòng đời đến cuối.

</template>
</Parallel>

<Parallel>
<template #en>

Clients request objects from the REPOSITORY using query methods that select objects based on criteria specified by the client, typically the value of certain attributes. The REPOSITORY retrieves the requested object, encapsulating the machinery of database queries and metadata mapping. REPOSITORIES can implement a variety of queries that select objects based on whatever criteria the client requires. They can also return summary information, such as a count of how many instances meet some criteria. They can even return summary calculations, such as the total across all matching objects of some numerical attribute.

</template>
<template #vi>

Client yêu cầu đối tượng từ REPOSITORY bằng các phương thức truy vấn chọn lọc đối tượng theo tiêu chí do client chỉ định — thường là giá trị của một số thuộc tính nhất định. REPOSITORY truy xuất đối tượng được yêu cầu, đóng gói toàn bộ cơ chế truy vấn cơ sở dữ liệu và ánh xạ metadata. REPOSITORY có thể triển khai nhiều loại truy vấn khác nhau, chọn lọc đối tượng theo bất kỳ tiêu chí nào client yêu cầu. Chúng cũng có thể trả về thông tin tóm tắt, chẳng hạn như số lượng instance đáp ứng một tiêu chí nào đó. Thậm chí chúng có thể trả về các phép tính tổng hợp, chẳng hạn như tổng của một thuộc tính số trên tất cả các đối tượng khớp.

</template>
</Parallel>

<figure id="fig-6-18" data-figs="6.18">
  <img src="/figs/ch06/fig-6-18.png" alt="Fig. 6.18" />
  <figcaption><strong>Fig. 6.18</strong> A REPOSITORY doing a search for a client<br><strong>Hình 6.18</strong> REPOSITORY thực hiện tìm kiếm cho client</figcaption>
</figure>

<Parallel>
<template #en>

A REPOSITORY lifts a huge burden from the client, which can now talk to a simple, intention-revealing interface, and ask for what it needs in terms of the model. To support all this requires a lot of complex technical infrastructure, but the interface is simple and conceptually connected to the domain model.

</template>
<template #vi>

REPOSITORY giải phóng client khỏi một gánh nặng lớn — client giờ đây có thể giao tiếp với một interface đơn giản, bộc lộ ý định, và yêu cầu những gì nó cần theo ngôn ngữ của model. Để hỗ trợ tất cả điều này đòi hỏi rất nhiều hạ tầng kỹ thuật phức tạp, nhưng interface thì đơn giản và kết nối về mặt khái niệm với domain model.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

For each type of object that needs global access, create an object that can provide the illusion of an in-memory collection of all objects of that type. Set up access through a well-known global interface.

</template>
<template #vi>

Với mỗi kiểu đối tượng cần truy cập toàn cục, hãy tạo ra một đối tượng có thể tạo ảo giác về một collection trong bộ nhớ chứa tất cả các đối tượng của kiểu đó. Thiết lập quyền truy cập thông qua một interface toàn cục được biết đến rộng rãi.

</template>
</Parallel>

<Parallel>
<template #en>

etc.

</template>
<template #vi>

(...)

</template>
</Parallel>

<Parallel>
<template #en>

Provide methods to add and remove objects, which will encapsulate the actual insertion or removal of data in the data store. Provide methods that select objects based on some criteria and return fully instantiated objects or collections of objects whose attribute values meet the criteria, thereby encapsulating the actual storage and query technology. Provide REPOSITORIES only for AGGREGATE roots that actually need direct access. Keep the client focused on the model, delegating all object storage and access to the REPOSITORIES.

</template>
<template #vi>

Cung cấp các phương thức thêm và xóa đối tượng, đóng gói thao tác chèn hoặc xóa dữ liệu thực tế trong kho dữ liệu. Cung cấp các phương thức chọn lọc đối tượng theo tiêu chí nào đó và trả về các đối tượng được khởi tạo đầy đủ hoặc các collection đối tượng có giá trị thuộc tính đáp ứng tiêu chí, qua đó đóng gói công nghệ lưu trữ và truy vấn thực tế. Chỉ cung cấp REPOSITORY cho những root AGGREGATE thực sự cần truy cập trực tiếp. Giữ cho client tập trung vào model, ủy thác toàn bộ việc lưu trữ và truy cập đối tượng cho các REPOSITORY.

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

REPOSITORIES have many advantages, including the following:

</template>
<template #vi>

REPOSITORY có nhiều ưu điểm, bao gồm:

</template>
</Parallel>

<Parallel>
<template #en>

- They present clients with a simple model for obtaining persistent objects and managing their life cycle.
- They decouple application and domain design from persistence technology, multiple database strategies, or even multiple data sources.
- They communicate design decisions about object access.
- They allow easy substitution of a dummy implementation, for use in testing (typically using an in-memory collection).

</template>
<template #vi>

- Chúng cung cấp cho client một model đơn giản để lấy các đối tượng bền vững và quản lý vòng đời của chúng.
- Chúng tách ứng dụng và thiết kế domain khỏi công nghệ bền vững, nhiều chiến lược cơ sở dữ liệu khác nhau, hoặc thậm chí nhiều nguồn dữ liệu.
- Chúng truyền đạt các quyết định thiết kế về cách truy cập đối tượng.
- Chúng cho phép dễ dàng thay thế bằng một triển khai giả, dùng trong kiểm thử (thường dùng một in-memory collection).

</template>
</Parallel>

<BiHeading anchor="repositories-s1" en="Querying a REPOSITORY" vi="Querying a REPOSITORY" />

<Parallel>
<template #en>

All repositories provide methods that allow a client to request objects matching some criteria, but there is a range of options of how to design this interface.

</template>
<template #vi>

Mọi repository đều cung cấp các phương thức cho phép client yêu cầu các đối tượng khớp với một số tiêu chí, nhưng có nhiều lựa chọn khác nhau về cách thiết kế interface này.

</template>
</Parallel>

<Parallel>
<template #en>

The easiest REPOSITORY to build has hard-coded queries with specific parameters. These queries can be various: retrieving an ENTITY by its identity (provided by almost all REPOSITORIES); requesting a collection of objects with a particular attribute value or a complex combination of parameters; selecting objects based on value ranges (such as date ranges); and even performing some calculations that fall within the general responsibility of a REPOSITORY (especially drawing on operations supported by the underlying database).

</template>
<template #vi>

REPOSITORY dễ xây dựng nhất là loại có các truy vấn được viết cứng (hard-coded) với tham số cụ thể. Các truy vấn này có thể rất đa dạng: truy xuất một ENTITY theo danh tính của nó (hầu hết REPOSITORY đều cung cấp); yêu cầu một collection các đối tượng có giá trị thuộc tính cụ thể hoặc tổ hợp tham số phức tạp; chọn lọc đối tượng theo khoảng giá trị (chẳng hạn khoảng ngày); thậm chí thực hiện một số phép tính thuộc phạm vi trách nhiệm chung của REPOSITORY (đặc biệt khai thác các phép toán mà cơ sở dữ liệu nền tảng hỗ trợ).

</template>
</Parallel>

<Parallel>
<template #en>

Although most queries return an object or a collection of objects, it also fits within the concept to return some types of summary calculations, such as an object count, or a sum of a numerical attribute that was intended by the model to be tallied.

</template>
<template #vi>

Mặc dù hầu hết các truy vấn trả về một đối tượng hoặc một collection đối tượng, nhưng cũng phù hợp trong khái niệm này khi trả về một số loại phép tính tóm tắt, chẳng hạn như số lượng đối tượng, hoặc tổng của một thuộc tính số mà model dự định được cộng dồn.

</template>
</Parallel>

<figure id="fig-6-20" data-figs="6.20">
  <img src="/figs/ch06/fig-6-20.png" alt="Fig. 6.20" />
  <figcaption><strong>Fig. 6.20</strong> A flexible, declarative SPECIFICATION of search criteria in a sophisticated REPOSITORY<br><strong>Hình 6.20</strong> Đặc tả tiêu chí tìm kiếm dạng khai báo linh hoạt trong một REPOSITORY phức tạp</figcaption>
</figure>

<Parallel>
<template #en>

Hard-coded queries can be built on top of any infrastructure and without a lot of investment, because they do just what some client would have had to do anyway.

</template>
<template #vi>

Các truy vấn được viết cứng có thể được xây dựng trên bất kỳ hạ tầng nào mà không cần đầu tư nhiều, vì chúng chỉ làm điều mà client nào đó lẽ ra phải tự làm.

</template>
</Parallel>

<Parallel>
<template #en>

On projects with a lot of querying, a REPOSITORY framework can be built that allows more flexible queries. This calls for a staff familiar with the necessary technology and is greatly aided by a supportive infrastructure.

</template>
<template #vi>

Trên các dự án có nhiều truy vấn phức tạp, có thể xây dựng một framework REPOSITORY cho phép các truy vấn linh hoạt hơn. Điều này đòi hỏi đội ngũ quen thuộc với công nghệ cần thiết và được hỗ trợ rất nhiều bởi một hạ tầng tương thích.

</template>
</Parallel>

<Parallel>
<template #en>

One particularly apt approach to generalizing REPOSITORIES through a framework is to use SPECIFICATION-based queries. A SPECIFICATION allows a client to describe (that is, specify) what it wants without concern for how it will be obtained. In the process, an object that can actually carry out the selection is created. This pattern will be discussed in depth in Chapter 9.

</template>
<template #vi>

Một cách tiếp cận đặc biệt phù hợp để tổng quát hóa REPOSITORY thông qua một framework là dùng các truy vấn dựa trên SPECIFICATION. SPECIFICATION cho phép client mô tả (tức là chỉ định) những gì nó muốn mà không cần quan tâm đến cách lấy được. Trong quá trình đó, một đối tượng có thể thực sự thực hiện việc chọn lọc sẽ được tạo ra. Pattern này sẽ được thảo luận chuyên sâu trong Chương 9.

</template>
</Parallel>

<figure id="fig-6-19" data-figs="6.19">
  <img src="/figs/ch06/fig-6-19.png" alt="Fig. 6.19" />
  <figcaption><strong>Fig. 6.19</strong> Hard-coded queries in a simple REPOSITORY<br><strong>Hình 6.19</strong> Các truy vấn được viết cứng trong một REPOSITORY đơn giản</figcaption>
</figure>

<Parallel>
<template #en>

The SPECIFICATION-based query is elegant and flexible. Depending on the infrastructure available, it may be a modest framework or it may be prohibitively difficult. Rob Mee and Edward Hieatt discuss more of the technical issues involved in designing such REPOSITORIES in Fowler 2003.

</template>
<template #vi>

Truy vấn dựa trên SPECIFICATION thì thanh lịch và linh hoạt. Tùy thuộc vào hạ tầng sẵn có, nó có thể là một framework khiêm tốn hoặc cũng có thể rất khó triển khai. Rob Mee và Edward Hieatt thảo luận thêm về các vấn đề kỹ thuật trong việc thiết kế các REPOSITORY như vậy trong Fowler 2003.

</template>
</Parallel>

<Parallel>
<template #en>

Even a REPOSITORY design with flexible queries should allow for the addition of specialized hard-coded queries. They might be convenience methods that encapsulate an often-used query or a query that doesn't return the objects themselves, such as a mathematical summary of selected objects. Frameworks that don't allow for such contingencies tend to distort the domain design or get bypassed by developers.

</template>
<template #vi>

Ngay cả một REPOSITORY được thiết kế với các truy vấn linh hoạt vẫn nên cho phép bổ sung thêm các truy vấn được viết cứng chuyên dụng. Chúng có thể là các phương thức tiện ích đóng gói một truy vấn hay được dùng, hoặc một truy vấn không trả về bản thân các đối tượng — chẳng hạn như một phép tính tóm tắt toán học trên các đối tượng được chọn. Các framework không cho phép những tình huống như vậy có xu hướng làm biến dạng thiết kế domain hoặc bị lập trình viên vòng qua.

</template>
</Parallel>

<BiHeading anchor="repositories-s2" en="Client Code Ignores REPOSITORY Implementation; Developers Do Not" vi="Client Code Ignores REPOSITORY Implementation; Developers Do Not" />

<Parallel>
<template #en>

Encapsulation of the persistence technology allows the client to be very simple, completely decoupled from the implementation of the REPOSITORY. But as is often the case with encapsulation, the developer must understand what is happening under the hood. The performance implications can be extreme when REPOSITORIES are used in different ways or work in different ways.

</template>
<template #vi>

Việc đóng gói công nghệ bền vững cho phép client rất đơn giản, hoàn toàn tách biệt khỏi phần triển khai của REPOSITORY. Nhưng như thường xảy ra với tính đóng gói, lập trình viên phải hiểu những gì đang diễn ra bên dưới. Tác động đến hiệu năng có thể rất nghiêm trọng khi REPOSITORY được sử dụng hoặc hoạt động theo những cách khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Kyle Brown told me the story of getting called in on a manufacturing application based on WebSphere that was being rolled out to production. The system was mysteriously running out of memory after a few hours of use. Kyle browsed through the code and found the reason: At one point, they were summarizing some information about every item in the plant. The developers had done this using a query called "all objects," which instantiated each of the objects and then selected the bits they needed. This code had the effect of bringing the entire database into memory at once! The problem hadn't shown up in testing because of the small amount of test data.

</template>
<template #vi>

Kyle Brown kể cho tôi nghe câu chuyện được gọi đến hỗ trợ một ứng dụng sản xuất xây dựng trên WebSphere đang được triển khai ra môi trường production. Hệ thống bí ẩn hết bộ nhớ sau vài giờ sử dụng. Kyle duyệt qua code và tìm ra nguyên nhân: tại một điểm, họ đang tổng hợp một số thông tin về mọi mặt hàng trong nhà máy. Các lập trình viên đã thực hiện điều này bằng một truy vấn gọi là "all objects", truy vấn này khởi tạo từng đối tượng rồi chọn lọc ra các phần cần thiết. Code này có tác dụng đưa toàn bộ cơ sở dữ liệu vào bộ nhớ cùng một lúc! Vấn đề không xuất hiện trong quá trình kiểm thử vì lượng dữ liệu kiểm thử quá nhỏ.

</template>
</Parallel>

<Parallel>
<template #en>

This is an obvious no-no, but much more subtle oversights can present equally serious problems. Developers need to understand the implications of using encapsulated behavior. That does not have to mean detailed familiarity with the implementation. Well-designed components can be characterized. (This is one of the main points of Chapter 10, "Supple Design.")

</template>
<template #vi>

Đây là điều hiển nhiên không được làm, nhưng những sai lầm tinh tế hơn nhiều cũng có thể gây ra những vấn đề nghiêm trọng không kém. Lập trình viên cần hiểu được hàm ý của việc sử dụng hành vi đóng gói. Điều đó không nhất thiết phải có nghĩa là phải quen thuộc chi tiết với phần triển khai. Các thành phần được thiết kế tốt có thể được đặc trưng hóa. (Đây là một trong những điểm chính của Chương 10, "Thiết kế mềm dẻo".)

</template>
</Parallel>

<Parallel>
<template #en>

As was discussed in Chapter 5, the underlying technology may constrain your modeling choices. For example, a relational database can place a practical limit on deep compositional object structures. In just the same way, there must be feedback to developers in both directions between the use of the REPOSITORY and the implementation of its queries.

</template>
<template #vi>

Như đã thảo luận trong Chương 5, công nghệ nền tảng có thể ràng buộc các lựa chọn mô hình hóa của bạn. Ví dụ, cơ sở dữ liệu quan hệ có thể đặt ra giới hạn thực tế đối với các cấu trúc đối tượng phức hợp sâu. Tương tự như vậy, phải có phản hồi đến lập trình viên theo cả hai chiều giữa việc sử dụng REPOSITORY và việc triển khai các truy vấn của nó.

</template>
</Parallel>

<BiHeading anchor="repositories-s3" en="Implementing a REPOSITORY" vi="Implementing a REPOSITORY" />

<Parallel>
<template #en>

Implementation will vary greatly, depending on the technology being used for persistence and the infrastructure you have. The ideal is to hide all the inner workings from the client (although not from the developer of the client), so that client code will be the same whether the data is stored in an object database, stored in a relational database, or simply held in memory. The REPOSITORY will delegate to the appropriate infrastructure services to get the job done. Encapsulating the mechanisms of storage, retrieval, and query is the most basic feature of a REPOSITORY implementation.

</template>
<template #vi>

Phần triển khai sẽ khác nhau đáng kể tùy thuộc vào công nghệ bền vững đang dùng và hạ tầng sẵn có. Lý tưởng là che giấu toàn bộ cơ chế bên trong khỏi client (dù không che với lập trình viên của client), để code client giống nhau bất kể dữ liệu được lưu trong object database, cơ sở dữ liệu quan hệ, hay đơn giản giữ trong bộ nhớ. REPOSITORY sẽ ủy thác cho các dịch vụ hạ tầng phù hợp để hoàn thành công việc. Đóng gói các cơ chế lưu trữ, truy xuất và truy vấn là tính năng cơ bản nhất của một triển khai REPOSITORY.

</template>
</Parallel>

<figure id="fig-6-21" data-figs="6.21">
  <img src="/figs/ch06/fig-6-21.png" alt="Fig. 6.21" />
  <figcaption><strong>Fig. 6.21</strong> The REPOSITORY encapsulates the underlying data store.<br><strong>Hình 6.21</strong> REPOSITORY đóng gói kho dữ liệu nền tảng bên dưới.</figcaption>
</figure>

<Parallel>
<template #en>

The REPOSITORY concept is adaptable to many situations. The possibilities of implementation are so diverse that I can only list some concerns to keep in mind.

</template>
<template #vi>

Khái niệm REPOSITORY có thể thích nghi với nhiều tình huống. Các khả năng triển khai rất đa dạng đến mức tôi chỉ có thể liệt kê một số điều cần lưu ý.

</template>
</Parallel>

<Parallel>
<template #en>

- Abstract the type. A REPOSITORY "contains" all instances of a specific type, but this does not mean that you need one REPOSITORY for each class. The type could be an abstract superclass of a hierarchy (for example, a TradeOrder could be a BuyOrder or a SellOrder). The type could be an interface whose implementers are not even hierarchically related. Or it could be a specific concrete

</template>
<template #vi>

- Trừu tượng hóa kiểu. REPOSITORY "chứa" tất cả các instance của một kiểu cụ thể, nhưng điều này không có nghĩa là bạn cần một REPOSITORY cho mỗi class. Kiểu đó có thể là một superclass trừu tượng của một phân cấp (ví dụ, TradeOrder có thể là BuyOrder hoặc SellOrder). Kiểu đó có thể là một interface mà các class triển khai không có quan hệ phân cấp với nhau. Hoặc nó có thể là một class cụ thể

</template>
</Parallel>

<Parallel>
<template #en>

class. Keep in mind that you may well face constraints imposed by the lack of such polymorphism in your database technology.

</template>
<template #vi>

cụ thể. Hãy ghi nhớ rằng bạn có thể gặp các ràng buộc do sự thiếu hỗ trợ đa hình như vậy trong công nghệ cơ sở dữ liệu của mình.

</template>
</Parallel>

<Parallel>
<template #en>

- Take advantage of the decoupling from the client. You have more freedom to change the implementation of a REPOSITORY than you would if the client were calling the mechanisms directly. You can take advantage of this to optimize for performance, by varying the query technique or by caching objects in memory, freely switching persistence strategies at any time. You can facilitate testing of the client code and the domain objects by providing an easily manipulated, dummy in-memory strategy.
- Leave transaction control to the client. Although the REPOSITORY will insert into and delete from the database, it will ordinarily not commit anything. It is tempting to commit after saving, for example, but the client presumably has the context to correctly initiate and commit units of work. Transaction management will be simpler if the REPOSITORY keeps its hands off.

</template>
<template #vi>

- Tận dụng sự tách biệt khỏi client. Bạn có nhiều tự do hơn để thay đổi phần triển khai của REPOSITORY so với trường hợp client gọi trực tiếp các cơ chế. Bạn có thể tận dụng điều này để tối ưu hóa hiệu năng, bằng cách thay đổi kỹ thuật truy vấn hoặc cache đối tượng trong bộ nhớ, tự do chuyển đổi chiến lược bền vững bất kỳ lúc nào. Bạn có thể tạo điều kiện thuận lợi cho việc kiểm thử code client và các domain object bằng cách cung cấp một chiến lược in-memory giả, dễ thao tác.
- Nhường quyền kiểm soát giao dịch cho client. Mặc dù REPOSITORY sẽ chèn vào và xóa khỏi cơ sở dữ liệu, nhưng thông thường nó sẽ không commit bất cứ điều gì. Có thể sẽ bị cám dỗ commit ngay sau khi lưu, nhưng client được giả định là có ngữ cảnh để khởi tạo và commit các đơn vị công việc một cách đúng đắn. Việc quản lý giao dịch sẽ đơn giản hơn nếu REPOSITORY không can thiệp vào.

</template>
</Parallel>

<Parallel>
<template #en>

Typically teams add a framework to the infrastructure layer to support the implementation of REPOSITORIES. In addition to the collaboration with the lower level infrastructure components, the REPOSITORY superclass might implement some basic queries, especially when a flexible query is being implemented. Unfortunately, with a type system such as Java's, this approach would force you to type returned objects as "Object," leaving the client to cast them to the REPOSITORY'S contained type. But of course, this will have to be done with queries that return collections anyway in Java.

</template>
<template #vi>

Thông thường các nhóm thêm một framework vào tầng hạ tầng để hỗ trợ việc triển khai REPOSITORY. Ngoài sự cộng tác với các thành phần hạ tầng cấp thấp hơn, superclass của REPOSITORY có thể triển khai một số truy vấn cơ bản, đặc biệt khi đang triển khai một truy vấn linh hoạt. Thật không may, với hệ thống kiểu như của Java, cách tiếp cận này buộc bạn phải định kiểu các đối tượng trả về là "Object", để client tự ép kiểu về kiểu mà REPOSITORY chứa. Tất nhiên, điều này cũng sẽ phải thực hiện với các truy vấn trả về collection trong Java.

</template>
</Parallel>

<Parallel>
<template #en>

Some additional guidance on implementing REPOSITORIES and some of their supporting technical patterns such as QUERY OBJECT can be found in Fowler (2003).

</template>
<template #vi>

Có thể tìm thêm hướng dẫn về việc triển khai REPOSITORY và một số pattern kỹ thuật hỗ trợ như QUERY OBJECT trong Fowler (2003).

</template>
</Parallel>

<BiHeading anchor="repositories-s4" en="Working Within Your Frameworks" vi="Working Within Your Frameworks" />

<Parallel>
<template #en>

Before implementing something like a REPOSITORY, you need to think carefully about the infrastructure you are committed to, especially any architectural frameworks. You may find that the framework provides services you can use to easily create a REPOSITORY, or you may find that the framework fights you all the way. You may discover that the architectural framework has already defined an equivalent pattern of getting persistent objects. Or you may discover that it has defined a pattern that is not like a REPOSITORY at all.

</template>
<template #vi>

Trước khi triển khai thứ gì đó như REPOSITORY, bạn cần suy nghĩ kỹ về hạ tầng mình đã cam kết, đặc biệt là bất kỳ architectural framework nào. Bạn có thể thấy rằng framework cung cấp các dịch vụ có thể dùng để tạo REPOSITORY một cách dễ dàng, hoặc bạn có thể thấy framework cản trở bạn từ đầu đến cuối. Bạn có thể khám phá ra rằng architectural framework đã định nghĩa sẵn một pattern tương đương để lấy các đối tượng bền vững. Hoặc bạn có thể phát hiện ra rằng nó đã định nghĩa một pattern hoàn toàn không giống REPOSITORY.

</template>
</Parallel>

<Parallel>
<template #en>

For example, your project might be committed to J2EE. Looking for conceptual affinities between the framework and the patterns of MODEL-DRIVEN DESIGN (and keeping in mind that an entity bean is not the same thing as an ENTITY), you may have chosen to use entity beans to correspond to AGGREGATE roots. The construct within the architectural framework of J2EE that is responsible for providing access to these objects is the "EJB Home." Trying to dress up the EJB Home to look like a REPOSITORY could lead to other problems.

</template>
<template #vi>

Ví dụ, dự án của bạn có thể đã cam kết với J2EE. Khi tìm kiếm sự tương đồng khái niệm giữa framework và các pattern của thiết kế hướng mô hình (và ghi nhớ rằng entity bean không phải là ENTITY), bạn có thể đã chọn dùng entity bean để tương ứng với root AGGREGATE. Cấu trúc trong architectural framework của J2EE chịu trách nhiệm cung cấp quyền truy cập đến các đối tượng này là "EJB Home." Cố gắng bọc EJB Home để trông giống REPOSITORY có thể dẫn đến những vấn đề khác.

</template>
</Parallel>

<Parallel>
<template #en>

In general, don't fight your frameworks. Seek ways to keep the fundamentals of domain-driven design and let go of the specifics when the framework is antagonistic. Look for affinities between the concepts of domain-driven design and the concepts in the framework. This is assuming that you have no choice but to use the framework. Many J2EE projects don't use entity beans at all. If you have the freedom, choose frameworks, or parts of frameworks, that are harmonious with the style of design you want to use.

</template>
<template #vi>

Nói chung, đừng chống lại framework của bạn. Hãy tìm cách giữ lại những nguyên tắc nền tảng của domain-driven design và buông bỏ những chi tiết cụ thể khi framework đối nghịch. Hãy tìm kiếm sự tương đồng giữa các khái niệm của domain-driven design và các khái niệm trong framework. Điều này giả định rằng bạn không có lựa chọn nào khác ngoài việc dùng framework đó. Nhiều dự án J2EE không dùng entity bean chút nào. Nếu bạn có quyền tự do, hãy chọn những framework — hoặc các phần của framework — hài hòa với phong cách thiết kế bạn muốn áp dụng.

</template>
</Parallel>

<BiHeading anchor="repositories-s5" en="The Relationship with FACTORIES" vi="The Relationship with FACTORIES" />

<Parallel>
<template #en>

A FACTORY handles the beginning of an object's life; a REPOSITORY helps manage the middle and the end. When objects are being held in memory, or stored in an object database, this is straightforward. But typically there is at least some object storage in relational databases, files, or other, non-object-oriented systems. In such cases, the retrieved data must be reconstituted into object form.

</template>
<template #vi>

FACTORY xử lý giai đoạn đầu vòng đời của đối tượng; REPOSITORY giúp quản lý giai đoạn giữa và cuối. Khi các đối tượng được giữ trong bộ nhớ hoặc lưu trong object database, điều này khá đơn giản. Nhưng thông thường sẽ có ít nhất một phần lưu trữ đối tượng trong cơ sở dữ liệu quan hệ, file, hoặc các hệ thống không hướng đối tượng khác. Trong những trường hợp như vậy, dữ liệu được truy xuất phải được tái tạo lại thành dạng đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

Because the REPOSITORY is, in this case, creating objects based on data, many people consider the REPOSITORY to be a FACTORY-indeed it is, from a technical point of view. But it is more useful to keep the model in the forefront, and as mentioned before, the reconstitution of a stored object is not the creation of a new conceptual object. In this domain-driven view of the design, FACTORIES and REPOSITORIES have distinct responsibilities. The FACTORY makes new objects; the REPOSITORY finds old objects. The client of a REPOSITORY should be given the illusion that the objects are in memory. The object may have to be reconstituted (yes, a new instance may be created), but it is the same conceptual object, still in the middle of its life cycle.

</template>
<template #vi>

Vì trong trường hợp này REPOSITORY đang tạo đối tượng từ dữ liệu, nhiều người xem REPOSITORY như là một FACTORY — và quả thực, từ góc độ kỹ thuật thì như vậy. Nhưng sẽ hữu ích hơn khi giữ model ở vị trí trung tâm, và như đã đề cập trước đó, việc tái tạo một đối tượng đã lưu không phải là việc tạo ra một đối tượng khái niệm mới. Trong góc nhìn domain-driven về thiết kế, FACTORY và REPOSITORY có các trách nhiệm riêng biệt. FACTORY tạo ra các đối tượng mới; REPOSITORY tìm lại các đối tượng cũ. Client của REPOSITORY nên được trao ảo giác rằng các đối tượng đang nằm trong bộ nhớ. Đối tượng đó có thể phải được tái tạo (đúng vậy, một instance mới có thể được tạo ra), nhưng đó vẫn là cùng một đối tượng khái niệm, vẫn đang ở giữa vòng đời của nó.

</template>
</Parallel>

<Parallel>
<template #en>

These two views can be reconciled by making the REPOSITORY delegate object creation to a FACTORY, which (in theory, though seldom in practice) could also be used to create objects from scratch.

</template>
<template #vi>

Hai góc nhìn này có thể được dung hòa bằng cách để REPOSITORY ủy thác việc tạo đối tượng cho FACTORY — FACTORY mà về lý thuyết (dù hiếm khi trong thực tế) cũng có thể được dùng để tạo đối tượng từ đầu.

</template>
</Parallel>

<figure id="fig-6-23" data-figs="6.23">
  <img src="/figs/ch06/fig-6-23.png" alt="Fig. 6.23" />
  <figcaption><strong>Fig. 6.23</strong> A client uses a REPOSITORY to store a new object.<br><strong>Hình 6.23</strong> Client dùng REPOSITORY để lưu trữ một đối tượng mới.</figcaption>
</figure>

<Parallel>
<template #en>

This clear separation also helps by unloading all responsibility for persistence from the FACTORIES. A FACTORY'S job is to instantiate a potentially complex object from data. If the product is a new object, the client will know this and can add it to the REPOSITORY, which will encapsulate the storage of the object in the database.

</template>
<template #vi>

Sự phân tách rõ ràng này còn giúp giải phóng FACTORY khỏi mọi trách nhiệm liên quan đến bền vững. Nhiệm vụ của FACTORY là khởi tạo một đối tượng có thể phức tạp từ dữ liệu. Nếu sản phẩm là một đối tượng mới, client sẽ biết điều này và có thể thêm nó vào REPOSITORY, nơi sẽ đóng gói việc lưu trữ đối tượng trong cơ sở dữ liệu.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch06/misc-024.png" alt="illustration" />

<Parallel>
<template #en>

One other case that drives people to combine FACTORY and REPOSITORY is the desire for "find or create" functionality, in which a client can describe an object it wants and, if no such object is found, will be given a newly created one. This function should be avoided. It is a minor convenience at best. A lot of cases in which it seems useful go away when ENTITIES and VALUE OBJECTS are distinguished. A

</template>
<template #vi>

Một trường hợp khác khiến người ta muốn kết hợp FACTORY và REPOSITORY là mong muốn có chức năng "tìm hoặc tạo" (find or create) — trong đó client mô tả đối tượng nó muốn và nếu không tìm thấy, nó sẽ được trao một đối tượng mới vừa tạo. Chức năng này nên tránh. Lợi ích của nó cùng lắm chỉ là một sự tiện lợi nhỏ. Nhiều trường hợp có vẻ hữu dụng sẽ tự biến mất khi ENTITY và VALUE OBJECT được phân biệt rõ ràng. Một

</template>
</Parallel>

<Parallel>
<template #en>

client that wants a VALUE OBJECT can go straight to a FACTORY and ask for a new one. Usually, the distinction between a new object and an existing object is important in the domain, and a framework that transparently combines them will actually muddle the situation.

</template>
<template #vi>

client muốn có VALUE OBJECT có thể đi thẳng đến FACTORY và yêu cầu một cái mới. Thông thường, sự phân biệt giữa một đối tượng mới và một đối tượng đã tồn tại là quan trọng trong domain, và một framework kết hợp chúng một cách trong suốt thực ra sẽ làm rối tình huống hơn.

</template>
</Parallel>

