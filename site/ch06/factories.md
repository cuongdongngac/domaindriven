---
title: "FACTORIES"
description: "Factory — nhà máy tạo đối tượng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Aggregate — khối tổng hợp</span><span class=\"nav-en\">AGGREGATES</span></span>"
  link: "/ch06/aggregates"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Repository — kho truy xuất đối tượng</span><span class=\"nav-en\">REPOSITORIES</span></span>"
  link: "/ch06/repositories"
---

<BiHeading anchor="factories" en="FACTORIES" vi="Factory — nhà máy tạo đối tượng" />

<img class="fig-inline" src="/figs/ch06/misc-020.png" alt="illustration" />

<Parallel>
<template #en>

When creation of an object, or an entire AGGREGATE, becomes complicated or reveals too much of the internal structure, FACTORIES provide encapsulation.

</template>
<template #vi>

Khi việc tạo ra một đối tượng, hoặc toàn bộ một AGGREGATE, trở nên phức tạp hoặc để lộ quá nhiều cấu trúc nội bộ, FACTORIES cung cấp cơ chế đóng gói.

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

Much of the power of objects rests in the intricate configuration of their internals and their associations. An object should be distilled until nothing remains that does not relate to its meaning or support its role in interactions. This mid-life cycle responsibility is plenty. Problems arise from overloading a complex object with responsibility for its own creation.

</template>
<template #vi>

Phần lớn sức mạnh của các đối tượng nằm ở cấu hình tinh tế giữa các thành phần nội bộ và các liên kết của chúng. Một đối tượng nên được chắt lọc đến mức không còn gì nằm ngoài ý nghĩa của nó hoặc không phục vụ vai trò của nó trong các tương tác. Trách nhiệm giữa vòng đời đó đã đủ nặng rồi. Vấn đề nảy sinh khi ta chất thêm cho một đối tượng phức tạp cả trách nhiệm tự tạo ra chính nó.

</template>
</Parallel>

<Parallel>
<template #en>

A car engine is an intricate piece of machinery, with dozens of parts collaborating to perform the engine's responsibility: to turn a shaft. One could imagine trying to design an engine block that could grab on to a set of pistons and insert them into its cylinders, spark plugs that would find their sockets and screw themselves in. But it seems unlikely that such a complicated machine would be as reliable or as efficient as our typical engines are. Instead, we accept that something else will assemble the pieces. Perhaps it will be a human mechanic or perhaps it will be an industrial robot. Both the robot and the human are actually more complex than the engine they assemble. The job of assembling parts is completely unrelated to the job of spinning a shaft. The assemblers function only during the creation of the car-you don't need a robot or a mechanic with you when you're driving. Because cars are never assembled and driven at the same time, there is no value in combining both of these functions into the same mechanism. Likewise, assembling a complex compound object is a job that is best separated from whatever job that object will have to do when it is finished.

</template>
<template #vi>

Động cơ ô tô là một cỗ máy tinh vi, với hàng chục bộ phận phối hợp để thực hiện trách nhiệm của động cơ: quay trục truyền động. Người ta có thể tưởng tượng ra một thân máy tự bắt lấy các piston rồi đẩy chúng vào xi-lanh, hay các bugi tự tìm đúng ổ và vặn mình vào. Nhưng khó có khả năng một cỗ máy phức tạp như vậy lại đáng tin cậy hay hiệu quả như những chiếc động cơ thông thường. Thay vào đó, ta chấp nhận để một thứ khác lắp ráp các bộ phận — có thể là thợ cơ khí người, có thể là robot công nghiệp. Cả robot lẫn con người thực ra đều phức tạp hơn chiếc động cơ mà họ lắp. Công việc lắp ráp hoàn toàn không liên quan đến công việc quay trục truyền động. Người lắp ráp chỉ hoạt động trong giai đoạn tạo ra chiếc xe — bạn không cần robot hay thợ máy ngồi cùng khi lái. Vì xe không bao giờ vừa được lắp ráp vừa chạy cùng một lúc, không có lý do gì để gộp hai chức năng đó vào cùng một cơ chế. Tương tự, việc lắp ráp một đối tượng phức hợp là một công việc nên được tách biệt hoàn toàn khỏi bất kỳ trách nhiệm nào đối tượng đó sẽ phải gánh khi hoàn thành.

</template>
</Parallel>

<Parallel>
<template #en>

But shifting responsibility to the other interested party, the client object in the application, leads to even worse problems. The client knows what job needs to be done and relies on the domain objects to carry out the necessary computations. If the client is expected to assemble the domain objects it needs, it must know something about the internal structure of the object. In order to enforce all the invariants that apply to the relationship of parts in the domain object, the client must know some of the object's rules. Even calling constructors couples the client to the concrete classes of the objects it is building. No change to the implementation of the domain objects can be made without changing the client, making refactoring harder.

</template>
<template #vi>

Nhưng chuyển trách nhiệm sang bên kia — đối tượng client trong ứng dụng — lại dẫn đến vấn đề còn tệ hơn. Client biết công việc cần làm là gì và dựa vào các domain object để thực hiện các phép tính cần thiết. Nếu client phải tự lắp ráp các domain object mà nó cần, nó buộc phải biết gì đó về cấu trúc nội bộ của đối tượng đó. Để thực thi tất cả các *bất biến* áp dụng cho quan hệ giữa các thành phần trong domain object, client phải biết một số quy tắc của đối tượng. Ngay cả việc gọi constructor cũng đã gắn chặt client với các class cụ thể của đối tượng nó đang tạo ra. Bất kỳ thay đổi nào trong phần triển khai của domain object đều đòi hỏi phải sửa cả client, khiến việc tái cấu trúc trở nên khó hơn.

</template>
</Parallel>

<Parallel>
<template #en>

A client taking on object creation becomes unnecessarily complicated and blurs its responsibility. It breaches the encapsulation of the domain objects and the AGGREGATES being created. Even worse, if the client is part of the application layer, then responsibilities have leaked out of the domain layer altogether. This tight coupling of the application to the specifics of the implementation strips away most of the benefits of abstraction in the domain layer and makes continuing changes ever more expensive.

</template>
<template #vi>

Một client gánh thêm trách nhiệm tạo đối tượng sẽ trở nên phức tạp không cần thiết và làm mờ nhòa trách nhiệm chính của nó. Điều đó phá vỡ tính đóng gói của các domain object và các AGGREGATE đang được tạo ra. Tệ hơn nữa, nếu client thuộc về tầng ứng dụng thì các trách nhiệm đã thực sự rò rỉ khỏi tầng domain. Sự gắn kết chặt chẽ này giữa ứng dụng và các chi tiết triển khai cụ thể sẽ bào mòn hầu hết lợi ích của việc trừu tượng hóa trong tầng domain và khiến mỗi lần thay đổi tiếp theo ngày càng tốn kém hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Creation of an object can be a major operation in itself, but complex assembly operations do not fit the responsibility of the created objects. Combining such responsibilities can produce ungainly designs that are hard to understand. Making the client direct construction muddies the design of the client, breaches encapsulation of the assembled object or AGGREGATE, and overly couples the client to the implementation of the created object.

</template>
<template #vi>

Việc tạo ra một đối tượng bản thân nó đã có thể là một thao tác quan trọng, nhưng các thao tác lắp ráp phức tạp không phù hợp với trách nhiệm của đối tượng được tạo ra. Kết hợp các trách nhiệm như vậy có thể tạo ra những thiết kế kỳ cục, khó hiểu. Việc để client trực tiếp điều khiển quá trình xây dựng sẽ làm rối thiết kế của client, phá vỡ tính đóng gói của đối tượng hoặc AGGREGATE được lắp ráp, và gắn kết client quá chặt với phần triển khai của đối tượng được tạo ra.

</template>
</Parallel>

<Parallel>
<template #en>

Complex object creation is a responsibility of the domain layer, yet that task does not belong to the objects that express the model. There are some cases in which an object creation and assembly corresponds to client a milestone significant in the domain, such as "open a bank account." But object creation and assembly usually have no meaning in the domain; they are a necessity of the implementation. To solve this problem, we have to add constructs to the domain design that are not ENTITIES, VALUE OBJECTS, or SERVICES. This is a departure from the previous chapter, and it is important to make the point clear: We are adding elements to the design that do not correspond to anything in the model, but they are nonetheless part of the domain layer's responsibility.

</template>
<template #vi>

Việc tạo ra các đối tượng phức tạp là trách nhiệm của tầng domain, nhưng nhiệm vụ đó không thuộc về các đối tượng biểu diễn model. Có một số trường hợp việc tạo và lắp ráp đối tượng tương ứng với một mốc quan trọng trong domain — chẳng hạn như "mở tài khoản ngân hàng". Nhưng thông thường, việc tạo và lắp ráp đối tượng không mang ý nghĩa gì trong domain; chúng chỉ là một nhu cầu tất yếu của phần triển khai. Để giải quyết vấn đề này, chúng ta phải thêm vào thiết kế domain những cấu trúc không phải là ENTITY, VALUE OBJECT hay SERVICE. Đây là sự khác biệt so với chương trước, và điều quan trọng cần nói rõ là: chúng ta đang thêm các phần tử vào thiết kế mà không tương ứng với bất cứ thứ gì trong model, nhưng chúng vẫn thuộc trách nhiệm của tầng domain.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="6.12">Figure 6.12</FigRef> Basic interactions with a FACTORY

</template>
<template #vi>

<FigRef figs="6.12">Hình 6.12</FigRef> Các tương tác cơ bản với một FACTORY

</template>
</Parallel>

<Parallel>
<template #en>

Every object-oriented language provides a mechanism for creating objects (constructors in Java and C++, instance creation class methods in Smalltalk, for example), but there is a need for more abstract construction mechanisms that are decoupled from the other objects. A program element whose responsibility is the creation of other objects is called a FACTORY.

</template>
<template #vi>

Mọi ngôn ngữ hướng đối tượng đều cung cấp cơ chế tạo đối tượng (constructor trong Java và C++, class method tạo instance trong Smalltalk, chẳng hạn), nhưng cần có những cơ chế xây dựng trừu tượng hơn, tách biệt khỏi các đối tượng khác. Một phần tử chương trình có trách nhiệm tạo ra các đối tượng khác được gọi là FACTORY (nhà máy tạo đối tượng).

</template>
</Parallel>

<figure id="fig-6-12" data-figs="6.12">
  <img src="/figs/ch06/fig-6-12.png" alt="Fig. 6.12" />
  <figcaption><strong>Fig. 6.12</strong> Basic interactions with a FACTORY<br><strong>Hình 6.12</strong> Các tương tác cơ bản với một FACTORY</figcaption>
</figure>

<Parallel>
<template #en>

Just as the interface of an object should encapsulate its implementation, thus allowing a client to use the object's behavior without knowing how it works, a FACTORY encapsulates the knowledge needed to create a complex object or AGGREGATE. It provides an interface that reflects the goals of the client and an abstract view of the created object.

</template>
<template #vi>

Cũng như interface của một đối tượng nên đóng gói phần triển khai của nó — để client có thể dùng hành vi của đối tượng mà không cần biết nó hoạt động thế nào — một FACTORY đóng gói toàn bộ tri thức cần thiết để tạo ra một đối tượng phức tạp hoặc một AGGREGATE. Nó cung cấp một interface phản ánh mục tiêu của client và một cái nhìn trừu tượng về đối tượng được tạo ra.

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Do đó:**

</template>
</Parallel>

<Parallel>
<template #en>

Shift the responsibility for creating instances of complex objects and AGGREGATES to a separate object, which may itself have no responsibility in the domain model but is still part of the domain design. Provide an interface that encapsulates all complex assembly and that does not require the client to reference the concrete classes of the objects being instantiated. Create entire AGGREGATES as a piece, enforcing their invariants.

</template>
<template #vi>

Chuyển trách nhiệm tạo các instance của đối tượng phức tạp và AGGREGATE sang một đối tượng riêng biệt — đối tượng này bản thân nó có thể không có trách nhiệm gì trong domain model, nhưng vẫn là một phần của thiết kế domain. Cung cấp một interface đóng gói toàn bộ quá trình lắp ráp phức tạp và không yêu cầu client tham chiếu đến các class cụ thể của đối tượng đang được khởi tạo. Tạo toàn bộ AGGREGATE như một khối thống nhất, đồng thời thực thi các *bất biến* của nó.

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

There are many ways to design FACTORIES. Several special-purpose creation patterns-FACTORY METHOD, ABSTRACT FACTORY, and BUILDER-were thoroughly treated in Gamma et al. 1995. That book mostly explored patterns for the most difficult object construction problems. The point here is not to delve deeply into designing FACTORIES, but rather to show the place of FACTORIES as important components of a domain design. Proper use of FACTORIES can help keep a MODEL-DRIVEN DESIGN on track.

</template>
<template #vi>

Có nhiều cách thiết kế FACTORY. Một số pattern tạo đối tượng chuyên dụng — FACTORY METHOD, ABSTRACT FACTORY và BUILDER — đã được trình bày kỹ lưỡng trong Gamma et al. 1995. Cuốn sách đó chủ yếu khám phá các pattern cho những bài toán xây dựng đối tượng khó nhất. Điểm mấu chốt ở đây không phải là đào sâu vào thiết kế FACTORY, mà là cho thấy vị trí của FACTORY như những thành phần quan trọng của một thiết kế domain. Sử dụng FACTORY đúng cách có thể giúp duy trì đúng hướng của thiết kế hướng mô hình (model-driven design).

</template>
</Parallel>

<Parallel>
<template #en>

The two basic requirements for any good FACTORY are

</template>
<template #vi>

Hai yêu cầu cơ bản của bất kỳ FACTORY tốt nào là:

</template>
</Parallel>

<Parallel>
<template #en>

1. Each creation method is atomic and enforces all invariants of the created object or AGGREGATE. A FACTORY should only be able to produce an object in a consistent state. For an ENTITY, this means the creation of the entire AGGREGATE, with all invariants satisfied, but probably with optional elements still to be added. For an immutable VALUE OBJECT, this means that all attributes are initialized to their correct final state. If the interface makes it possible to request an object that can't be created correctly, then an exception should be raised or some other mechanism should be invoked that will ensure that no improper return value is possible.
2. The FACTORY should be abstracted to the type desired, rather than the concrete class(es) created. The sophisticated FACTORY patterns in Gamma et al. 1995 help with this.

</template>
<template #vi>

1. Mỗi phương thức tạo đối tượng phải có tính nguyên tử và thực thi tất cả các *bất biến* của đối tượng hoặc AGGREGATE được tạo ra. FACTORY chỉ nên có thể tạo ra một đối tượng ở trạng thái nhất quán. Với ENTITY, điều này có nghĩa là tạo toàn bộ AGGREGATE với tất cả *bất biến* được thỏa mãn, nhưng có thể vẫn còn các phần tử tùy chọn chưa được thêm vào. Với VALUE OBJECT bất biến, điều này có nghĩa là tất cả các thuộc tính được khởi tạo về trạng thái cuối cùng đúng của chúng. Nếu interface cho phép yêu cầu một đối tượng không thể được tạo đúng cách, thì một ngoại lệ nên được ném ra hoặc một cơ chế khác nên được kích hoạt để đảm bảo không có giá trị trả về không hợp lệ nào.
2. FACTORY nên được trừu tượng hóa đến kiểu mong muốn, chứ không phải các class cụ thể được tạo ra. Các pattern FACTORY phức tạp trong Gamma et al. 1995 giúp ích cho điều này.

</template>
</Parallel>

<BiHeading anchor="factories-s1" en="Choosing FACTORIES and Their Sites" vi="Choosing FACTORIES and Their Sites" />

<Parallel>
<template #en>

Generally speaking, you create a factory to build something whose details you want to hide, and you place the FACTORY where you want the control to be. These decisions usually revolve around AGGREGATES.

</template>
<template #vi>

Nói chung, bạn tạo ra một factory để xây dựng thứ gì đó mà bạn muốn che giấu chi tiết, và bạn đặt FACTORY ở nơi bạn muốn kiểm soát. Những quyết định này thường xoay quanh các AGGREGATE.

</template>
</Parallel>

<Parallel>
<template #en>

For example, if you needed to add elements inside a preexisting AGGREGATE, you might create a FACTORY METHOD on the root of the AGGREGATE. This hides the implementation of the interior of the AGGREGATE from any external client, while giving the root responsibility for ensuring the integrity of the AGGREGATE as elements are added, as shown in <FigRef figs="6.13">Figure 6.13</FigRef> on the next page.

</template>
<template #vi>

Ví dụ, nếu bạn cần thêm các phần tử vào bên trong một AGGREGATE đã tồn tại, bạn có thể tạo một FACTORY METHOD trên root của AGGREGATE đó. Điều này che giấu phần triển khai bên trong AGGREGATE khỏi bất kỳ client bên ngoài nào, trong khi giao cho root trách nhiệm đảm bảo tính toàn vẹn của AGGREGATE khi các phần tử được thêm vào, như minh họa trong <FigRef figs="6.13">Hình 6.13</FigRef>.

</template>
</Parallel>

<Parallel>
<template #en>

Another example would be to place a FACTORY METHOD on an object that is closely involved in spawning another object, although it doesn't own the product once it is created. When the data and possibly the rules of one object are very dominant in the creation of an object, this saves pulling information out of the spawner to be used elsewhere to create the object. It also communicates the special relationship between the spawner and the product.

</template>
<template #vi>

Một ví dụ khác là đặt FACTORY METHOD trên một đối tượng có liên quan mật thiết đến việc sinh ra một đối tượng khác, dù nó không sở hữu sản phẩm sau khi tạo xong. Khi dữ liệu và có thể cả các quy tắc của một đối tượng đóng vai trò quyết định trong việc tạo ra một đối tượng khác, cách này giúp tránh phải lấy thông tin từ đối tượng nguồn để dùng ở chỗ khác khi tạo đối tượng. Nó cũng thể hiện mối quan hệ đặc biệt giữa đối tượng nguồn và sản phẩm được tạo ra.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="6.13">Figure 6.13</FigRef> A FACTORY METHOD encapsulates expansion of an AGGREGATE.

</template>
<template #vi>

<FigRef figs="6.13">Hình 6.13</FigRef> FACTORY METHOD đóng gói việc mở rộng một AGGREGATE.

</template>
</Parallel>

<figure id="fig-6-13" data-figs="6.13">
  <img src="/figs/ch06/fig-6-13.png" alt="Fig. 6.13" />
  <figcaption><strong>Fig. 6.13</strong> A FACTORY METHOD encapsulates expansion of an AGGREGATE.<br><strong>Hình 6.13</strong> FACTORY METHOD đóng gói việc mở rộng một AGGREGATE.</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="6.14">Figure 6.14</FigRef> A FACTORY METHOD spawns an ENTITY that is not part of the same AGGREGATE.

</template>
<template #vi>

<FigRef figs="6.14">Hình 6.14</FigRef> FACTORY METHOD sinh ra một ENTITY không thuộc cùng AGGREGATE.

</template>
</Parallel>

<Parallel>
<template #en>

In <FigRef figs="6.14">Figure 6.14</FigRef>, the Trade Order is not part of the same AGGREGATE as the Brokerage Account because, for a start, it will go on to interact with the trade execution application, where the Brokerage Account would only be in the way. Even so, it seems natural to give the Brokerage Account control over the creation of Trade Orders. The Brokerage Account contains information that will be embedded in the Trade Order (starting with its own identity), and it contains rules that govern what trades are allowed. We might also benefit from hiding the implementation of Trade Order. For example, it might be refactored into a hierarchy, with separate subclasses for Buy Order and Sell Order. The FACTORY keeps the client from being coupled to the concrete classes.

</template>
<template #vi>

Trong <FigRef figs="6.14">Hình 6.14</FigRef>, Trade Order không thuộc cùng AGGREGATE với Brokerage Account bởi vì, trước hết, nó sẽ tiếp tục tương tác với ứng dụng thực thi giao dịch, nơi mà Brokerage Account chỉ gây cản trở. Dù vậy, việc giao cho Brokerage Account quyền kiểm soát quá trình tạo Trade Order có vẻ rất tự nhiên. Brokerage Account chứa thông tin sẽ được nhúng vào Trade Order (bắt đầu bằng chính danh tính của nó), và nó chứa các quy tắc quy định những giao dịch nào được phép. Chúng ta cũng có thể hưởng lợi từ việc che giấu phần triển khai của Trade Order. Ví dụ, nó có thể được tái cấu trúc thành một phân cấp, với các lớp con riêng biệt cho Buy Order và Sell Order. FACTORY giữ cho client không bị gắn kết với các class cụ thể.

</template>
</Parallel>

<figure id="fig-6-14" data-figs="6.14">
  <img src="/figs/ch06/fig-6-14.png" alt="Fig. 6.14" />
  <figcaption><strong>Fig. 6.14</strong> A FACTORY METHOD spawns an ENTITY that is not part of the same AGGREGATE.<br><strong>Hình 6.14</strong> FACTORY METHOD sinh ra một ENTITY không thuộc cùng AGGREGATE.</figcaption>
</figure>

<Parallel>
<template #en>

A FACTORY is very tightly coupled to its product, so a FACTORY should be attached only to an object that has a close natural relationship with the product. When there is something we want to hideeither the concrete implementation or the sheer complexity of construction-yet there doesn't seem to be a natural host, we must create a dedicated FACTORY object or SERVICE. A standalone FACTORY usually produces an entire AGGREGATE, handing out a reference to the root, and ensuring that the product AGGREGATE'S invariants are enforced. If an object interior to an AGGREGATE needs a FACTORY, and the AGGREGATE root is not a reasonable home for it, then go ahead and make a standalone FACTORY. But respect the rules limiting access within an AGGREGATE, and make sure there are only transient references to the product from outside the AGGREGATE.

</template>
<template #vi>

FACTORY gắn kết rất chặt với sản phẩm của nó, vì vậy FACTORY chỉ nên được gắn vào một đối tượng có quan hệ tự nhiên gần gũi với sản phẩm đó. Khi có điều gì đó chúng ta muốn che giấu — dù là phần triển khai cụ thể hay chỉ đơn thuần là độ phức tạp của việc xây dựng — mà lại không có một đối tượng chủ nào phù hợp, chúng ta phải tạo ra một đối tượng FACTORY hoặc SERVICE riêng biệt. FACTORY độc lập thường tạo ra toàn bộ một AGGREGATE, trả về tham chiếu đến root, và đảm bảo rằng các *bất biến* của AGGREGATE sản phẩm được thực thi. Nếu một đối tượng nằm bên trong AGGREGATE cần một FACTORY, và root AGGREGATE không phải là nơi thích hợp để đặt nó, thì hãy tạo một FACTORY độc lập. Nhưng cần tôn trọng các quy tắc giới hạn truy cập trong AGGREGATE, và đảm bảo rằng chỉ có các tham chiếu tạm thời đến sản phẩm từ bên ngoài AGGREGATE.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch06/misc-021.png" alt="illustration" />

<BiHeading anchor="factories-s2" en="When a Constructor Is All You Need" vi="When a Constructor Is All You Need" />

<Parallel>
<template #en>

I've seen far too much code in which all instances are created by directly calling class constructors, or whatever the primitive level of instance creation is for the programming language. The introduction of FACTORIES has great advantages, and is generally underused. Yet there are times when the directness of a constructor makes it the best choice. FACTORIES can actually obscure simple objects that don't use polymorphism.

</template>
<template #vi>

Tôi đã thấy quá nhiều code mà trong đó mọi instance đều được tạo bằng cách gọi trực tiếp constructor của class, hoặc bất cứ cơ chế tạo instance nguyên thủy nào của ngôn ngữ lập trình. Việc đưa vào FACTORY có những lợi thế lớn và thường bị khai thác chưa đúng mức. Dù vậy, đôi khi sự trực tiếp của constructor lại khiến nó trở thành lựa chọn tốt nhất. FACTORY thực ra có thể làm mờ những đối tượng đơn giản không sử dụng đa hình.

</template>
</Parallel>

<Parallel>
<template #en>

The trade-offs favor a bare, public constructor in the following circumstances.

</template>
<template #vi>

Có một số hoàn cảnh mà sự cân nhắc nghiêng về phía sử dụng constructor public đơn thuần.

</template>
</Parallel>

<Parallel>
<template #en>

- The class is the type. It is not part of any interesting hierarchy, and it isn't used polymorphically by implementing an interface.
- The client cares about the implementation, perhaps as a way of choosing a STRATEGY.

</template>
<template #vi>

- Class chính là kiểu. Nó không thuộc bất kỳ phân cấp nào đáng quan tâm và không được dùng đa hình thông qua việc triển khai một interface.
- Client quan tâm đến phần triển khai cụ thể, có thể như một cách lựa chọn một STRATEGY.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 6.15 A standalone FACTORY builds AGGREGATE.

</template>
<template #vi>

Hình 6.15 FACTORY độc lập xây dựng AGGREGATE.

</template>
</Parallel>

<Parallel>
<template #en>

- All of the attributes of the object are available to the client, so that no object creation gets nested inside the constructor exposed to the client.
- The construction is not complicated.
- A public constructor must follow the same rules as a FACTORY: It must be an atomic operation that satisfies all invariants of the created object.

</template>
<template #vi>

- Tất cả các thuộc tính của đối tượng đều có thể tiếp cận được với client, do đó không có việc tạo đối tượng nào bị lồng bên trong constructor mà client thấy.
- Quá trình xây dựng không phức tạp.
- Một constructor public phải tuân theo những quy tắc giống như FACTORY: nó phải là một thao tác nguyên tử thỏa mãn tất cả *bất biến* của đối tượng được tạo ra.

</template>
</Parallel>

<Parallel>
<template #en>

Avoid calling constructors within constructors of other classes. Constructors should be dead simple. Complex assemblies, especially of AGGREGATES, call for FACTORIES. The threshold for choosing to use a little FACTORY METHOD isn't high.

</template>
<template #vi>

Tránh gọi constructor bên trong constructor của các class khác. Constructor nên hết sức đơn giản. Các quá trình lắp ráp phức tạp — đặc biệt là với AGGREGATE — đòi hỏi phải dùng FACTORY. Ngưỡng để quyết định sử dụng một FACTORY METHOD nhỏ không cao.

</template>
</Parallel>

<Parallel>
<template #en>

The Java class library offers interesting examples. All collections implement interfaces that decouple the client from the concrete implementation. Yet they are all created by direct calls to constructors. A FACTORY could have encapsulated the collection hierarchy. The FACTORY's methods could have allowed a client to ask for the features it needed, with the FACTORY selecting the appropriate class to instantiate. Code that created collections would be more expressive, and new collection classes could be installed without breaking every Java program.

</template>
<template #vi>

Thư viện class của Java cung cấp những ví dụ thú vị. Tất cả các collection đều triển khai interface để tách client khỏi phần triển khai cụ thể. Vậy mà tất cả chúng đều được tạo bằng cách gọi trực tiếp constructor. Một FACTORY có thể đã đóng gói phân cấp collection đó. Các phương thức của FACTORY có thể cho phép client yêu cầu những tính năng nó cần, còn FACTORY sẽ tự chọn class thích hợp để khởi tạo. Code tạo collection sẽ biểu đạt rõ hơn, và các class collection mới có thể được thêm vào mà không làm hỏng mọi chương trình Java.

</template>
</Parallel>

<Parallel>
<template #en>

But there is a case in favor of the concrete constructors. First, the choice of implementation can be performance sensitive for many applications, so an application might want control. (Even so, a really smart FACTORY could accommodate such factors.) Anyway, there aren't very many collection classes, so it isn't that complicated to choose.

</template>
<template #vi>

Nhưng cũng có lý do ủng hộ việc dùng constructor cụ thể. Trước hết, việc lựa chọn phần triển khai có thể ảnh hưởng đến hiệu năng trong nhiều ứng dụng, vì vậy ứng dụng có thể muốn tự kiểm soát. (Dù vậy, một FACTORY đủ thông minh vẫn có thể xử lý được những yếu tố đó.) Thêm nữa, không có quá nhiều class collection, nên việc lựa chọn không đến mức quá phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

The abstract collection types preserve some value in spite of the lack of a FACTORY because of their usage patterns. Collections are very often created in one place and used in another. This means that the client that ultimately uses the collection-adding, removing, and retrieving its contents-can still talk to the interface and be decoupled from the implementation. The selection of a collection class typically falls to the object that owns the collection, or to the owning object's FACTORY.

</template>
<template #vi>

Các kiểu collection trừu tượng vẫn có giá trị dù thiếu FACTORY, nhờ vào cách chúng được sử dụng. Collection thường được tạo ra ở một nơi và dùng ở nơi khác. Điều này có nghĩa là client cuối cùng dùng collection — để thêm, xóa và truy xuất nội dung — vẫn có thể giao tiếp qua interface và tách biệt khỏi phần triển khai. Việc chọn class collection thường do đối tượng sở hữu collection đó quyết định, hoặc do FACTORY của đối tượng sở hữu đó.

</template>
</Parallel>

<BiHeading anchor="factories-s3" en="Designing the Interface" vi="Designing the Interface" />

<Parallel>
<template #en>

When designing the method signature of a FACTORY, whether standalone or FACTORY METHOD, keep in mind these two points.

</template>
<template #vi>

Khi thiết kế chữ ký phương thức của một FACTORY — dù là độc lập hay FACTORY METHOD — cần ghi nhớ hai điểm sau.

</template>
</Parallel>

<Parallel>
<template #en>

- Each operation must be atomic. You have to pass in everything needed to create a complete product in a single interaction with the FACTORY. You also have to decide what will happen if creation fails, in the event that some invariant isn't satisfied. You could throw an exception or just return a null. To be consistent, consider adopting a coding standard for failures in FACTORIES.
- The FACTORY will be coupled to its arguments. If you are not careful in your selection of input parameters, you can create a rat's nest of dependencies. The degree of coupling will depend on what you do with the argument. If it is simply plugged into the product, you've created a modest dependency. If you are picking parts out of the argument to use in the construction, the coupling gets tighter.

</template>
<template #vi>

- Mỗi thao tác phải có tính nguyên tử. Bạn phải truyền vào mọi thứ cần thiết để tạo ra sản phẩm hoàn chỉnh trong một lần tương tác duy nhất với FACTORY. Bạn cũng phải quyết định điều gì sẽ xảy ra nếu việc tạo thất bại — khi một *bất biến* nào đó không được thỏa mãn. Bạn có thể ném một ngoại lệ hoặc đơn giản trả về null. Để nhất quán, hãy cân nhắc áp dụng một tiêu chuẩn code thống nhất cho các trường hợp FACTORY thất bại.
- FACTORY sẽ bị gắn kết với các tham số của nó. Nếu không cẩn thận trong việc chọn tham số đầu vào, bạn có thể tạo ra một mớ phụ thuộc rối rắm. Mức độ gắn kết phụ thuộc vào những gì bạn làm với tham số đó. Nếu nó chỉ đơn giản được cắm vào sản phẩm, bạn đã tạo ra một phụ thuộc khiêm tốn. Nếu bạn lấy các phần từ tham số để dùng trong quá trình xây dựng, sự gắn kết sẽ chặt hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The safest parameters are those from a lower design layer. Even within a layer, there tend to be natural strata with more basic objects that are used by higher level objects. (Such layering will be discussed in different ways in Chapter 10, "Supple Design," and again in Chapter 16, "Large-Scale Structure.")

</template>
<template #vi>

Các tham số an toàn nhất là những tham số đến từ tầng thiết kế thấp hơn. Ngay cả trong một tầng, thường có các lớp tự nhiên với những đối tượng cơ bản hơn được dùng bởi các đối tượng cấp cao hơn. (Cách phân lớp như vậy sẽ được thảo luận theo các góc độ khác nhau trong Chương 10, "Thiết kế mềm dẻo", và lại xuất hiện trong Chương 16, "Cấu trúc quy mô lớn".)

</template>
</Parallel>

<Parallel>
<template #en>

Another good choice of parameter is an object that is closely related to the product in the model, so that no new dependency is being added. In the earlier example of a Purchase Order Item, the FACTORY METHOD takes a Catalog Part as an argument, which is an essential association for the Item. This adds a direct dependency between the Purchase Order class and the Part. But these three objects form a close conceptual group. The Purchase Order's AGGREGATE already referenced the Part, anyway. So giving control to the AGGREGATE root and encapsulating the AGGREGATE'S internal structure is a good trade-off.

</template>
<template #vi>

Một lựa chọn tham số tốt khác là một đối tượng có quan hệ gần gũi với sản phẩm trong model, để không thêm phụ thuộc mới nào. Trong ví dụ trước về Purchase Order Item, FACTORY METHOD nhận một Catalog Part làm tham số — đây là một liên kết thiết yếu với Item. Điều này thêm một phụ thuộc trực tiếp giữa class Purchase Order và Part. Nhưng ba đối tượng này tạo thành một nhóm khái niệm gắn bó. AGGREGATE của Purchase Order vốn đã tham chiếu đến Part rồi. Vì vậy, việc giao quyền kiểm soát cho root AGGREGATE và đóng gói cấu trúc nội bộ của AGGREGATE là một đánh đổi hợp lý.

</template>
</Parallel>

<Parallel>
<template #en>

Use the abstract type of the arguments, not their concrete classes. The FACTORY is coupled to the concrete class of the products; it does not need to be coupled to concrete parameters also.

</template>
<template #vi>

Hãy dùng kiểu trừu tượng của các tham số, không phải các class cụ thể của chúng. FACTORY đã gắn kết với class cụ thể của sản phẩm; nó không cần phải gắn kết với cả các tham số cụ thể nữa.

</template>
</Parallel>

<Parallel>
<template #en>

**Where Does Invariant Logic Go?**

</template>
<template #vi>

**Logic bất biến nằm ở đâu?**

</template>
</Parallel>

<Parallel>
<template #en>

A FACTORY is responsible for ensuring that all invariants are met for the object or AGGREGATE it creates; yet you should always think twice before removing the rules applying to an object outside that object. The FACTORY can delegate invariant checking to the product, and this is often best.

</template>
<template #vi>

FACTORY có trách nhiệm đảm bảo rằng tất cả *bất biến* được thỏa mãn đối với đối tượng hoặc AGGREGATE mà nó tạo ra; tuy nhiên bạn nên luôn cân nhắc kỹ trước khi đưa các quy tắc áp dụng cho một đối tượng ra ngoài đối tượng đó. FACTORY có thể ủy quyền việc kiểm tra *bất biến* cho sản phẩm, và đây thường là cách tốt nhất.

</template>
</Parallel>

<Parallel>
<template #en>

But FACTORIES have a special relationship with their products. They already know their product's internal structure, and their entire reason for being involves the implementation of their product. Under some circumstances, there are advantages to placing invariant logic in the FACTORY and reducing clutter in the product. This is especially appealing with AGGREGATE rules (which span many objects). It is especially unappealing with FACTORY METHODS attached to other domain objects.

</template>
<template #vi>

Nhưng FACTORY có một mối quan hệ đặc biệt với sản phẩm của mình. Nó đã biết cấu trúc nội bộ của sản phẩm, và toàn bộ lý do tồn tại của nó gắn liền với việc triển khai sản phẩm đó. Trong một số hoàn cảnh, có lợi thế khi đặt logic *bất biến* vào trong FACTORY và giảm bớt sự lộn xộn trong sản phẩm. Điều này đặc biệt hấp dẫn với các quy tắc AGGREGATE (vốn trải rộng qua nhiều đối tượng). Nhưng nó lại không phù hợp khi đặt vào FACTORY METHOD gắn với các domain object khác.

</template>
</Parallel>

<Parallel>
<template #en>

Although in principle invariants apply at the end of every operation, often the transformations allowed to the object can never bring them into play. There might be a rule that applies to the assignment of the identity attributes of an ENTITY. But after creation that identity is immutable. VALUE OBJECTS are completely immutable. An object doesn't need to carry around logic that will never be applied in its active lifetime. In such cases, the FACTORY is a logical place to put invariants, keeping the product simpler.

</template>
<template #vi>

Mặc dù về nguyên tắc các *bất biến* áp dụng vào cuối mỗi thao tác, nhưng thường thì các phép biến đổi được phép thực hiện trên đối tượng sẽ không bao giờ kích hoạt chúng. Có thể có một quy tắc áp dụng cho việc gán các thuộc tính nhận dạng của một ENTITY. Nhưng sau khi tạo ra, danh tính đó là bất biến. VALUE OBJECT hoàn toàn bất biến. Một đối tượng không cần mang theo logic mà sẽ không bao giờ được áp dụng trong suốt vòng đời hoạt động của nó. Trong những trường hợp như vậy, FACTORY là nơi hợp lý để đặt các *bất biến*, giúp cho sản phẩm đơn giản hơn.

</template>
</Parallel>

<BiHeading anchor="factories-s4" en="ENTITY FACTORIES Versus VALUE OBJECT FACTORIES" vi="ENTITY FACTORIES Versus VALUE OBJECT FACTORIES" />

<Parallel>
<template #en>

ENTITY FACTORIES differ from VALUE OBJECT FACTORIES in two ways. VALUE OBJECTS are immutable; the product comes out complete in its final form. So the FACTORY operations have to allow for a full description of the product. ENTITY FACTORIES tend to take just the essential attributes required to make a valid AGGREGATE. Details can be added later if they are not required by an invariant.

</template>
<template #vi>

FACTORY cho ENTITY khác với FACTORY cho VALUE OBJECT ở hai điểm. VALUE OBJECT là bất biến; sản phẩm ra khỏi FACTORY đã hoàn chỉnh ở dạng cuối cùng của nó. Vì vậy, các thao tác của FACTORY phải cho phép mô tả đầy đủ sản phẩm. FACTORY cho ENTITY thường chỉ nhận những thuộc tính thiết yếu cần thiết để tạo ra một AGGREGATE hợp lệ. Các chi tiết có thể được bổ sung sau nếu chúng không được yêu cầu bởi một *bất biến*.

</template>
</Parallel>

<Parallel>
<template #en>

Then there are the issues involved in assigning identity to an ENTITY-irrelevant to a VALUE OBJECT. As pointed out in Chapter 5, an identifier can either be assigned automatically by the program or supplied from the outside, typically by the user. If a customer's identity is to be tracked by the telephone number, then that telephone number must obviously be passed in as an argument to the FACTORY. When the program is assigning an identifier, the FACTORY is a good place to control it. Although the actual generation of a unique tracking ID is typically done by a database "sequence" or other infrastructure mechanism, the FACTORY knows what to ask for and where to put it.

</template>
<template #vi>

Tiếp theo là các vấn đề liên quan đến việc gán danh tính cho ENTITY — điều này không liên quan đến VALUE OBJECT. Như đã chỉ ra trong Chương 5, một mã định danh có thể được tự động gán bởi chương trình hoặc được cung cấp từ bên ngoài, thường là từ người dùng. Nếu danh tính của khách hàng được theo dõi bằng số điện thoại, thì số điện thoại đó rõ ràng phải được truyền vào như một tham số cho FACTORY. Khi chương trình tự gán mã định danh, FACTORY là nơi thích hợp để kiểm soát việc đó. Mặc dù việc tạo ra một ID theo dõi duy nhất thường do cơ chế "sequence" của cơ sở dữ liệu hoặc các cơ chế hạ tầng khác thực hiện, FACTORY biết cần yêu cầu gì và đặt nó ở đâu.

</template>
</Parallel>

<BiHeading anchor="factories-s5" en="Reconstituting Stored Objects" vi="Reconstituting Stored Objects" />

<Parallel>
<template #en>

Up to this point, the FACTORY has played its part in the very beginning of an object's life cycle. At some point, most objects get stored in databases or transmitted through a network, and few current database technologies retain the object character of their contents. Most transmission methods flatten an object into an even more limited presentation. Therefore, retrieval requires a potentially complex process of reassembling the parts into a live object.

</template>
<template #vi>

Cho đến điểm này, FACTORY đóng vai trò của mình ở giai đoạn rất đầu của vòng đời đối tượng. Đến một lúc nào đó, hầu hết các đối tượng sẽ được lưu vào cơ sở dữ liệu hoặc truyền qua mạng, trong khi ít công nghệ cơ sở dữ liệu hiện nay giữ lại được tính chất đối tượng của nội dung. Hầu hết các phương thức truyền dữ liệu đều "làm phẳng" đối tượng thành một dạng biểu diễn còn hạn chế hơn. Do đó, việc truy xuất đòi hỏi một quá trình có thể khá phức tạp để lắp ráp lại các phần thành một đối tượng sống động.

</template>
</Parallel>

<Parallel>
<template #en>

A FACTORY used for reconstitution is very similar to one used for creation, with two major differences.

</template>
<template #vi>

FACTORY dùng để tái tạo (reconstitution) rất giống với FACTORY dùng để tạo mới, với hai điểm khác biệt chính.

</template>
</Parallel>

<Parallel>
<template #en>

1. An ENTITY FACTORY used for reconstitution does not assign a new tracking ID. To do so would lose the continuity with the object's previous incarnation. So identifying attributes must be part of the input parameters in a FACTORY reconstituting a stored object.
2. A FACTORY reconstituting an object will handle violation of an invariant differently. During creation of a new object, a FACTORY should simply balk when an invariant isn't met, but a more flexible response may be necessary in reconstitution. If an object already exists somewhere in the system (such as in the database), this fact cannot be ignored. Yet we also can't ignore the rule violation. There has to be some strategy for repairing such inconsistencies, which can make reconstitution more challenging than the creation of new objects.

</template>
<template #vi>

1. FACTORY cho ENTITY dùng để tái tạo không gán một ID theo dõi mới. Làm vậy sẽ mất đi sự liên tục với phiên bản trước của đối tượng. Vì vậy, các thuộc tính nhận dạng phải là một phần của tham số đầu vào trong FACTORY tái tạo một đối tượng đã lưu.
2. FACTORY tái tạo đối tượng sẽ xử lý vi phạm *bất biến* theo cách khác. Khi tạo mới đối tượng, FACTORY nên đơn giản từ chối khi một *bất biến* không được thỏa mãn, nhưng khi tái tạo có thể cần một phản ứng linh hoạt hơn. Nếu một đối tượng đã tồn tại ở đâu đó trong hệ thống (chẳng hạn trong cơ sở dữ liệu), thực tế này không thể bỏ qua. Song ta cũng không thể bỏ qua sự vi phạm quy tắc. Phải có một chiến lược nào đó để sửa chữa các bất nhất quán như vậy, điều này có thể khiến việc tái tạo trở nên thách thức hơn so với việc tạo đối tượng mới.

</template>
</Parallel>

<Parallel>
<template #en>

Figures 6.16 and 6.17 (on the next page) show two kinds of reconstitution. Object-mapping technologies may provide some or all of these services in the case of database reconstitution, which is convenient. Whenever there is exposed complexity in reconstituting an object from another medium, the FACTORY is a good option.

</template>
<template #vi>

Hình 6.16 và 6.17 minh họa hai dạng tái tạo. Các công nghệ ánh xạ đối tượng có thể cung cấp một phần hoặc toàn bộ các dịch vụ này trong trường hợp tái tạo từ cơ sở dữ liệu, điều này rất tiện lợi. Bất cứ khi nào có sự phức tạp lộ ra trong việc tái tạo đối tượng từ một phương tiện khác, FACTORY là một lựa chọn tốt.

</template>
</Parallel>

<Parallel>
<template #en>

To sum up, the access points for creation of instances must be identified, and their scope must be defined explicitly. They may simply be constructors, but often there is a need for a more abstract or elaborate instance creation mechanism. This need introduces new constructs into the design: FACTORIES. FACTORIES usually do not express any part of the model, yet they are a part of the domain design that helps keep the model-expressing objects sharp.

</template>
<template #vi>

Tóm lại, các điểm truy cập để tạo ra các instance phải được xác định rõ ràng và phạm vi của chúng phải được định nghĩa tường minh. Chúng có thể chỉ đơn giản là các constructor, nhưng thường cần có cơ chế tạo instance trừu tượng hoặc tinh vi hơn. Nhu cầu này đưa vào thiết kế các cấu trúc mới: FACTORY. FACTORY thường không biểu diễn bất kỳ phần nào của model, nhưng chúng là một phần của thiết kế domain giúp cho các đối tượng biểu diễn model luôn sắc bén.

</template>
</Parallel>

<Parallel>
<template #en>

A FACTORY encapsulates the life cycle transitions of creation and reconstitution. Another transition that exposes technical complexity that can swamp the domain design is the transition to and from storage. This transition is the responsibility of another domain design construct, the REPOSITORY.

</template>
<template #vi>

FACTORY đóng gói các giai đoạn chuyển tiếp vòng đời của việc tạo mới và tái tạo. Một giai đoạn chuyển tiếp khác lộ ra sự phức tạp kỹ thuật có thể nhấn chìm thiết kế domain là giai đoạn chuyển đổi đến và từ bộ lưu trữ. Giai đoạn chuyển tiếp này là trách nhiệm của một cấu trúc thiết kế domain khác: REPOSITORY.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch06/misc-022.png" alt="illustration" />

