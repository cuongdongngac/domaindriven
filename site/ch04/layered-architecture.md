---
title: "LAYERED ARCHITECTURE"
description: "Kiến trúc phân lớp (layered architecture)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 4: Cô lập tầng miền</span><span class=\"nav-en\">Chapter 4: Isolating the Domain</span></span>"
  link: "/ch04/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">&quot;Anti-pattern&quot; Smart UI</span><span class=\"nav-en\">THE SMART UI &quot;ANTI-PATTERN&quot;</span></span>"
  link: "/ch04/the-smart-ui-anti-pattern"
---

<BiHeading anchor="layered-architecture" en="LAYERED ARCHITECTURE" vi="Kiến trúc phân lớp (layered architecture)" />

<img class="fig-inline" src="/figs/ch04/misc-010.png" alt="illustration" />

<Parallel>
<template #en>

For a shipping application to support the simple user act of selecting a cargo's destination from a list of cities, there must be program code that (1) draws a widget on the screen, (2) queries the database for all the possible cities, (3) interprets the user's input and validates it, (4) associates the selected city with the cargo, and (5) commits the change to the database. All of this code is part of the same program, but only a little of it is related to the business of shipping.

</template>
<template #vi>

Để một ứng dụng vận tải hàng hóa hỗ trợ hành động đơn giản của người dùng là chọn điểm đến cho lô hàng từ một danh sách thành phố, cần có mã chương trình: (1) vẽ widget trên màn hình, (2) truy vấn cơ sở dữ liệu lấy tất cả thành phố có thể chọn, (3) phân tích và xác thực đầu vào của người dùng, (4) gắn thành phố đã chọn với lô hàng, và (5) lưu thay đổi vào cơ sở dữ liệu. Tất cả mã này đều thuộc cùng một chương trình, nhưng chỉ một phần nhỏ trong số đó liên quan đến nghiệp vụ vận chuyển.

</template>
</Parallel>

<Parallel>
<template #en>

Software programs involve design and code to carry out many different kinds of tasks. They accept user input, carry out business logic, access databases, communicate over networks, display information to users, and so on. So the code involved in each program function can be substantial.

</template>
<template #vi>

Các chương trình phần mềm bao gồm thiết kế và mã để thực hiện nhiều loại tác vụ khác nhau. Chúng tiếp nhận đầu vào từ người dùng, thực thi logic nghiệp vụ, truy cập cơ sở dữ liệu, giao tiếp qua mạng, hiển thị thông tin cho người dùng, v.v. Vì thế lượng mã liên quan đến từng chức năng của chương trình có thể rất đáng kể.

</template>
</Parallel>

<Parallel>
<template #en>

In an object-oriented program, UI, database, and other support code often gets written directly into the business objects. Additional business logic is embedded in the behavior of UI widgets and database scripts. This happens because it is the easiest way to make things work, in the short run.

</template>
<template #vi>

Trong một chương trình hướng đối tượng, mã UI, cơ sở dữ liệu và các mã hỗ trợ khác thường được viết trực tiếp vào các đối tượng nghiệp vụ. Logic nghiệp vụ bổ sung được nhúng vào hành vi của các widget UI và các script cơ sở dữ liệu. Điều này xảy ra vì đây là cách dễ nhất để mọi thứ hoạt động trong ngắn hạn.

</template>
</Parallel>

<Parallel>
<template #en>

When the domain-related code is diffused through such a large amount of other code, it becomes extremely difficult to see and to reason about. Superficial changes to the UI can actually change business logic. To change a business rule may require meticulous tracing of UI code, database code, or other program elements. Implementing coherent, model-driven objects becomes impractical. Automated testing is awkward. With all the technologies and logic involved in each activity, a program must be kept very simple or it becomes impossible to understand.

</template>
<template #vi>

Khi mã liên quan đến miền bị phân tán trong một lượng lớn mã khác, việc nhìn thấy và lập luận về nó trở nên cực kỳ khó khăn. Những thay đổi bề ngoài đối với UI có thể thực sự thay đổi logic nghiệp vụ. Để thay đổi một quy tắc nghiệp vụ có thể đòi hỏi phải truy vết tỉ mỉ mã UI, mã cơ sở dữ liệu hoặc các phần tử chương trình khác. Việc cài đặt các đối tượng nhất quán, hướng mô hình trở nên không thực tế. Kiểm thử tự động trở nên khó xử. Với tất cả các công nghệ và logic liên quan trong mỗi hoạt động, chương trình phải được giữ rất đơn giản hoặc nó sẽ trở nên không thể hiểu được.

</template>
</Parallel>

<Parallel>
<template #en>

Creating programs that can handle very complex tasks calls for separation of concerns, allowing concentration on different parts of the design in isolation. At the same time, the intricate interactions within the system must be maintained in spite of the separation.

</template>
<template #vi>

Tạo ra các chương trình có thể xử lý các tác vụ rất phức tạp đòi hỏi phải tách biệt các mối quan tâm, cho phép tập trung vào từng phần khác nhau của thiết kế một cách riêng lẻ. Đồng thời, các tương tác phức tạp bên trong hệ thống vẫn phải được duy trì bất chấp sự tách biệt đó.

</template>
</Parallel>

<Parallel>
<template #en>

There are all sorts of ways a software system might be divided, but through experience and convention, the industry has converged on LAYERED ARCHITECTURES, and specifically a few fairly standard layers. The metaphor of layering is so widely used that it feels intuitive to most developers. Many good discussions of layering are available in the literature, sometimes in the format of a pattern (as in Buschmann et al. 1996, pp. 31-51). The essential principle is that any element of a layer depends only on other elements in the same layer or on elements of the layers "beneath" it. Communication upward must pass through some indirect mechanism, which I'll discuss a little later.

</template>
<template #vi>

Có nhiều cách khác nhau để phân chia một hệ thống phần mềm, nhưng qua kinh nghiệm và quy ước, ngành công nghiệp đã hội tụ về KIẾN TRÚC PHÂN LỚP, cụ thể là một vài lớp khá chuẩn. Ẩn dụ phân lớp được sử dụng rộng rãi đến mức hầu hết các nhà phát triển cảm thấy nó trực quan. Nhiều thảo luận hay về phân lớp có sẵn trong tài liệu, đôi khi ở dạng pattern (như trong Buschmann et al. 1996, tr. 31–51). Nguyên tắc cốt lõi là bất kỳ phần tử nào của một lớp chỉ phụ thuộc vào các phần tử khác trong cùng lớp đó hoặc các phần tử của các lớp "bên dưới" nó. Giao tiếp hướng lên phải đi qua một số cơ chế gián tiếp mà tôi sẽ thảo luận sau.

</template>
</Parallel>

<Parallel>
<template #en>

The value of layers is that each specializes in a particular aspect of a computer program. This specialization allows more cohesive designs of each aspect, and it makes these designs much easier to interpret. Of course, it is vital to choose layers that isolate the most important cohesive design aspects. Again, experience and convention have led to some convergence. Although there are many variations, most successful architectures use some version of these four conceptual layers:

</template>
<template #vi>

Giá trị của các lớp nằm ở chỗ mỗi lớp chuyên biệt hóa vào một khía cạnh cụ thể của chương trình máy tính. Sự chuyên biệt hóa này cho phép thiết kế gắn kết hơn ở từng khía cạnh, và làm cho các thiết kế đó dễ diễn giải hơn nhiều. Tất nhiên, điều quan trọng là chọn các lớp cô lập được những khía cạnh thiết kế gắn kết quan trọng nhất. Một lần nữa, kinh nghiệm và quy ước đã dẫn đến sự hội tụ nhất định. Dù có nhiều biến thể, hầu hết các kiến trúc thành công đều sử dụng một dạng nào đó của bốn lớp khái niệm sau:

</template>
</Parallel>

<Parallel>
<template #en>

| User Interface (or Presentation Layer)   | Responsible for showing information to the user and interpreting the user's commands. The external actor might sometimes be another computer system rather than a human user.                                                                                                                                                                                                                                                                                                                                                                                                                             |
|------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Application Layer                        | Defines the jobs the software is supposed to do and directs the expressive domain objects to work out problems. The tasks this layer is responsible for are meaningful to the business or necessary for interac- tion with the application layers of other systems. This layer is kept thin. It does not contain business rules or knowledge, but only coordinates tasks and delegates work to collaborations of domain objects in the next layer down. It does not have state reflecting the business situation, but it can have state that reflects the progress of a task for the user or the program. |
| Domain Layer (or Model Layer)            | Responsible for representing concepts of the business, information about the business situation, and business rules. State that reflects the business situation is con- trolled and used here, even though the technical de- tails of storing it are delegated to the infrastructure. This layer is the heart of business software.                                                                                                                                                                                                                                                                       |
| Infrastructure Layer                     | Provides generic technical capabilities that support the higher layers: message sending for the application, persistence for the domain, drawing widgets for the UI, and so on. The infrastructure layer may also sup- port the pattern of interactions between the four lay- ers through an architectural framework.                                                                                                                                                                                                                                                                                     |

</template>
<template #vi>

| Tầng giao diện người dùng (hay Tầng trình bày) | Chịu trách nhiệm hiển thị thông tin cho người dùng và diễn giải các lệnh của người dùng. Đôi khi tác nhân bên ngoài có thể là một hệ thống máy tính khác thay vì người dùng là con người. |
|------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Tầng ứng dụng | Xác định các công việc mà phần mềm phải thực hiện và điều phối các đối tượng miền biểu đạt để giải quyết vấn đề. Các tác vụ mà lớp này chịu trách nhiệm mang ý nghĩa nghiệp vụ hoặc cần thiết cho việc tương tác với tầng ứng dụng của các hệ thống khác. Lớp này được giữ mỏng. Nó không chứa quy tắc hay kiến thức nghiệp vụ, mà chỉ phối hợp các tác vụ và ủy thác công việc cho các cộng tác viên là đối tượng miền ở tầng dưới. Nó không có trạng thái phản ánh tình huống nghiệp vụ, nhưng có thể có trạng thái phản ánh tiến trình của một tác vụ dành cho người dùng hoặc chương trình. |
| Tầng miền (hay Tầng mô hình) | Chịu trách nhiệm biểu diễn các khái niệm của nghiệp vụ, thông tin về tình huống nghiệp vụ và các quy tắc nghiệp vụ. Trạng thái phản ánh tình huống nghiệp vụ được kiểm soát và sử dụng tại đây, dù các chi tiết kỹ thuật về lưu trữ được ủy thác cho hạ tầng. Lớp này là trái tim của phần mềm nghiệp vụ. |
| Tầng hạ tầng | Cung cấp các khả năng kỹ thuật chung hỗ trợ các tầng bên trên: gửi tin nhắn cho ứng dụng, tính bền vững cho miền, vẽ widget cho UI, v.v. Tầng hạ tầng cũng có thể hỗ trợ mô hình tương tác giữa bốn tầng thông qua một khung kiến trúc. |

</template>
</Parallel>

<Parallel>
<template #en>

Some projects don't make a sharp distinction between the user interface and application layers. Others have multiple infrastructure layers. But it is the crucial separation of the domain layer that enables MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Một số dự án không phân biệt rõ ràng giữa tầng giao diện người dùng và tầng ứng dụng. Một số khác có nhiều tầng hạ tầng. Nhưng chính sự tách biệt quan trọng của tầng miền mới là điều tạo điều kiện cho THIẾT KẾ HƯỚNG MÔ HÌNH.

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Vì vậy:**

</template>
</Parallel>

<Parallel>
<template #en>

Partition a complex program into layers. Develop a design within each layer that is cohesive and that depends only on the layers below. Follow standard architectural patterns to provide loose coupling to the layers above. Concentrate all the code related to the domain model in one layer and isolate it from the user interface, application, and infrastructure code. The domain objects, free of the responsibility of displaying themselves, storing themselves, managing application tasks, and so forth, can be focused on expressing the

</template>
<template #vi>

Phân chia một chương trình phức tạp thành các lớp. Phát triển một thiết kế bên trong mỗi lớp có tính gắn kết và chỉ phụ thuộc vào các lớp bên dưới. Tuân theo các pattern kiến trúc chuẩn để cung cấp khớp nối lỏng với các lớp bên trên. Tập trung tất cả mã liên quan đến mô hình miền vào một lớp và cô lập nó khỏi mã giao diện người dùng, ứng dụng và hạ tầng. Các đối tượng miền, được giải phóng khỏi trách nhiệm tự hiển thị, tự lưu trữ, quản lý tác vụ ứng dụng, v.v., có thể tập trung vào việc biểu đạt

</template>
</Parallel>

<Parallel>
<template #en>

**domain model. This allows a model to evolve to be rich enough and clear enough to capture essential business knowledge and put it to work.**

</template>
<template #vi>

**mô hình miền. Điều này cho phép mô hình phát triển đủ phong phú và đủ rõ ràng để nắm bắt kiến thức nghiệp vụ thiết yếu và đưa nó vào vận hành.**

</template>
</Parallel>

<Parallel>
<template #en>

Separating the domain layer from the infrastructure and user interface layers allows a much cleaner design of each layer. Isolated layers are much less expensive to maintain, because they tend to evolve at different rates and respond to different needs. The separation also helps with deployment in a distributed system, by allowing different layers to be placed flexibly in different servers or clients, in order to minimize communication overhead and improve performance (Fowler 1996).

</template>
<template #vi>

Tách tầng miền khỏi tầng hạ tầng và tầng giao diện người dùng cho phép thiết kế từng lớp sạch hơn nhiều. Các lớp được cô lập ít tốn kém hơn nhiều để bảo trì, vì chúng có xu hướng phát triển theo tốc độ khác nhau và đáp ứng các nhu cầu khác nhau. Sự tách biệt cũng hỗ trợ việc triển khai trong hệ thống phân tán, bằng cách cho phép các lớp khác nhau được đặt linh hoạt trên các máy chủ hoặc máy khách khác nhau, để giảm thiểu chi phí giao tiếp và cải thiện hiệu năng (Fowler 1996).

</template>
</Parallel>

<BiHeading anchor="layered-architecture-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="layered-architecture-s2" en="Partitioning Online Banking Functionality into Layers" vi="Phân chia chức năng ngân hàng trực tuyến thành các lớp" />

<Parallel>
<template #en>

An application provides various capabilities for maintaining bank accounts. One feature is funds transfer, in which the user enters or chooses two account numbers and an amount of money and then initiates a transfer.

</template>
<template #vi>

Một ứng dụng cung cấp nhiều khả năng để quản lý tài khoản ngân hàng. Một tính năng là chuyển tiền, trong đó người dùng nhập hoặc chọn hai số tài khoản và một số tiền rồi khởi tạo lệnh chuyển.

</template>
</Parallel>

<Parallel>
<template #en>

To make this example manageable, I've omitted major technical features, most notably security. The domain design is also oversimplified. (Realistic complexity would only increase the need for layered architecture.) Furthermore, the particular infrastructure implied here is meant to be simple and obvious to make the example clear-it is not a suggested design. The responsibilities of the remaining functionality would be layered as shown in <FigRef figs="4.1">Figure 4.1</FigRef>.

</template>
<template #vi>

Để ví dụ này dễ theo dõi, tôi đã bỏ qua các tính năng kỹ thuật quan trọng, đáng chú ý nhất là bảo mật. Thiết kế miền cũng được đơn giản hóa quá mức. (Sự phức tạp thực tế chỉ tăng thêm nhu cầu về kiến trúc phân lớp.) Hơn nữa, hạ tầng cụ thể được ngụ ý ở đây được thiết kế để đơn giản và rõ ràng nhằm làm sáng tỏ ví dụ—đây không phải là một thiết kế được khuyến nghị. Các trách nhiệm của chức năng còn lại sẽ được phân lớp như được thể hiện trong <FigRef figs="4.1">Hình 4.1</FigRef>.

</template>
</Parallel>

<Parallel>
<template #en>

Note that the domain layer, not the application layer, is responsible for fundamental business rules-in this case, the rule is "Every credit has a matching debit."

</template>
<template #vi>

Lưu ý rằng tầng miền, không phải tầng ứng dụng, chịu trách nhiệm về các quy tắc nghiệp vụ cơ bản—trong trường hợp này, quy tắc là "Mọi khoản ghi có đều có khoản ghi nợ tương ứng."

</template>
</Parallel>

<Parallel>
<template #en>

The application also makes no assumptions about the source of the transfer request. The program presumably includes a UI with entry fields for account numbers and amounts and with buttons for commands. But that user interface could be replaced by a wire request in XML without affecting the application layer or any of the lower layers. This decoupling is important not because projects frequently need to replace user interfaces with wire requests but because a clean separation of concerns keeps the design of each layer easy to understand and maintain.

</template>
<template #vi>

Ứng dụng cũng không đưa ra giả định nào về nguồn của yêu cầu chuyển tiền. Chương trình được cho là bao gồm một UI với các trường nhập cho số tài khoản và số tiền cùng các nút lệnh. Nhưng giao diện người dùng đó có thể được thay thế bằng một yêu cầu wire trong XML mà không ảnh hưởng đến tầng ứng dụng hay bất kỳ tầng nào thấp hơn. Sự tách rời này quan trọng không phải vì các dự án thường xuyên cần thay thế giao diện người dùng bằng yêu cầu wire, mà vì sự tách biệt rõ ràng các mối quan tâm giữ cho thiết kế mỗi lớp dễ hiểu và dễ bảo trì.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="4.1">Figure 4.1</FigRef> Objects carry out responsibilities consistent with their layer and are more coupled to other objects in their layer.

</template>
<template #vi>

<FigRef figs="4.1">Hình 4.1</FigRef> Các đối tượng thực hiện trách nhiệm phù hợp với lớp của chúng và được kết hợp chặt hơn với các đối tượng khác trong cùng lớp.

</template>
</Parallel>

<figure id="fig-4-1" data-figs="4.1">
  <img src="/figs/ch04/fig-4-1.png" alt="Fig. 4.1" />
  <figcaption><strong>Fig. 4.1</strong> Objects carry out responsibilities consistent with their layer and are more coupled to other objects in their layer.<br><strong>Hình 4.1</strong> <em>Các đối tượng thực hiện trách nhiệm phù hợp với lớp của chúng và được kết hợp chặt hơn với các đối tượng khác trong cùng lớp.</em></figcaption>
</figure>

<Parallel>
<template #en>

In fact, <FigRef figs="4.1">Figure 4.1</FigRef> itself mildly illustrates the problem of not isolating the domain. Because everything from the request to transaction control had to be included, the domain layer had to be dumbed down to keep the overall interaction simple enough to follow. If we were focused on the design of the isolated domain layer, we would have space on the page and in our heads for a model that better represented the domain's rules, perhaps including ledgers, credit and debit objects, or monetary transaction objects.

</template>
<template #vi>

Thực ra, <FigRef figs="4.1">Hình 4.1</FigRef> bản thân nó cũng minh họa nhẹ nhàng vấn đề của việc không cô lập miền. Vì mọi thứ từ yêu cầu đến kiểm soát giao dịch đều phải được đưa vào, tầng miền phải bị đơn giản hóa để giữ cho tương tác tổng thể đủ đơn giản để theo dõi. Nếu chúng ta tập trung vào thiết kế của tầng miền được cô lập, chúng ta sẽ có không gian trên trang và trong đầu cho một mô hình biểu diễn tốt hơn các quy tắc của miền, có lẽ bao gồm sổ cái, các đối tượng ghi có và ghi nợ, hoặc các đối tượng giao dịch tiền tệ.

</template>
</Parallel>

<BiHeading anchor="layered-architecture-s3" en="Relating the Layers" vi="Kết nối các lớp" />

<Parallel>
<template #en>

So far the discussion has focused on the separation of layers and the way in which that partitioning improves the design of each aspect of the program, particularly the domain layer. But of course, the layers have to be connected. To do this without losing the benefit of the separation is the motivation behind a number of patterns.

</template>
<template #vi>

Cho đến nay cuộc thảo luận tập trung vào sự tách biệt của các lớp và cách phân chia đó cải thiện thiết kế của mỗi khía cạnh của chương trình, đặc biệt là tầng miền. Nhưng tất nhiên, các lớp phải được kết nối với nhau. Làm điều này mà không mất đi lợi ích của sự tách biệt chính là động lực đằng sau một số pattern.

</template>
</Parallel>

<Parallel>
<template #en>

Layers are meant to be loosely coupled, with design dependencies in only one direction. Upper layers can use or manipulate elements of lower ones straightforwardly by calling their public interfaces, holding references to them (at least temporarily), and generally using conventional means of interaction. But when an object of a lower level needs to communicate upward (beyond answering a direct query), we need another mechanism, drawing on architectural patterns for relating layers such as callbacks or OBSERVERS (Gamma et al. 1995).

</template>
<template #vi>

Các lớp được thiết kế để kết hợp lỏng lẻo, với các phụ thuộc thiết kế chỉ theo một chiều. Các lớp trên có thể sử dụng hoặc thao tác các phần tử của lớp dưới một cách trực tiếp bằng cách gọi các giao diện công khai của chúng, giữ tham chiếu đến chúng (ít nhất là tạm thời), và thường sử dụng các phương tiện tương tác thông thường. Nhưng khi một đối tượng ở cấp thấp hơn cần giao tiếp hướng lên (ngoài việc trả lời một truy vấn trực tiếp), chúng ta cần một cơ chế khác, dựa trên các pattern kiến trúc để kết nối các lớp như callbacks hoặc OBSERVERS (Gamma et al. 1995).

</template>
</Parallel>

<Parallel>
<template #en>

The grandfather of patterns for connecting the UI to the application and domain layers is MODEL-VIEW-CONTROLLER (MVC). It was pioneered in the Smalltalk world back in the 1970s and has inspired many of the UI architectures that followed. Fowler (2003) discusses this pattern and several useful variations on the theme. Larman (1998) explores these concerns in the MODEL-VIEW SEPARATION PATTERN, and his APPLICATION COORDINATOR is one approach to connecting the application layer.

</template>
<template #vi>

Pattern tổ tiên để kết nối UI với tầng ứng dụng và tầng miền là MODEL-VIEW-CONTROLLER (MVC). Nó được tiên phong trong thế giới Smalltalk vào những năm 1970 và đã truyền cảm hứng cho nhiều kiến trúc UI tiếp theo. Fowler (2003) thảo luận về pattern này và một số biến thể hữu ích. Larman (1998) khám phá những vấn đề này trong MODEL-VIEW SEPARATION PATTERN, và APPLICATION COORDINATOR của ông là một cách tiếp cận để kết nối tầng ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

There are other styles of connecting the UI and the application. For our purposes, all approaches are fine as long as they maintain the isolation of the domain layer, allowing domain objects to be designed without simultaneously thinking about the user interface that might interact with them.

</template>
<template #vi>

Có các phong cách khác để kết nối UI và ứng dụng. Với mục đích của chúng ta, mọi cách tiếp cận đều ổn miễn là chúng duy trì sự cô lập của tầng miền, cho phép thiết kế các đối tượng miền mà không cần đồng thời nghĩ đến giao diện người dùng có thể tương tác với chúng.

</template>
</Parallel>

<Parallel>
<template #en>

The infrastructure layer usually does not initiate action in the domain layer. Being "below" the domain layer, it should have no specific knowledge of the domain it is serving. Indeed, such technical capabilities are most often offered as SERVICES. For example, if an application needs to send an e-mail, some message-sending interface can be located in the infrastructure layer and the application layer elements can request the transmission of the message. This decoupling gives some extra versatility. The message-sending interface might be connected to an e-mail sender, a fax sender, or whatever else is available. But the main benefit is simplifying the application layer, keeping it narrowly focused on its job: knowing when to send a message, but not burdened with how.

</template>
<template #vi>

Tầng hạ tầng thường không khởi tạo hành động trong tầng miền. Vì nằm "bên dưới" tầng miền, nó không nên có kiến thức cụ thể về miền mà nó phục vụ. Thực vậy, các khả năng kỹ thuật như vậy thường được cung cấp dưới dạng SERVICE. Ví dụ, nếu một ứng dụng cần gửi email, một số giao diện gửi tin nhắn có thể được đặt trong tầng hạ tầng và các phần tử của tầng ứng dụng có thể yêu cầu truyền tin nhắn. Sự tách rời này tạo thêm tính linh hoạt. Giao diện gửi tin nhắn có thể được kết nối với bộ gửi email, bộ gửi fax, hoặc bất cứ thứ gì có sẵn. Nhưng lợi ích chính là đơn giản hóa tầng ứng dụng, giữ cho nó tập trung hẹp vào công việc của mình: biết khi nào cần gửi tin nhắn, nhưng không bị vướng bận bởi việc gửi như thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

The application and domain layers call on the SERVICES provided by the infrastructure layer. When the scope of a SERVICE has been well chosen and its interface well designed, the caller can remain loosely coupled and uncomplicated by the elaborate behavior the SERVICE interface encapsulates.

</template>
<template #vi>

Tầng ứng dụng và tầng miền gọi đến các SERVICE do tầng hạ tầng cung cấp. Khi phạm vi của một SERVICE được chọn tốt và giao diện của nó được thiết kế tốt, bên gọi có thể vẫn được kết hợp lỏng và không bị làm phức tạp bởi hành vi phức tạp mà giao diện SERVICE đóng gói.

</template>
</Parallel>

<Parallel>
<template #en>

But not all infrastructure comes in the form of SERVICES callable from the higher layers. Some technical components are designed to directly support the basic functions of other layers (such as providing an abstract base class for all domain objects) and provide the mechanisms for them to relate (such as implementations of MVC and the like). Such an "architectural framework" has much more impact on the design of the other parts of the program.

</template>
<template #vi>

Nhưng không phải tất cả hạ tầng đều ở dạng SERVICE có thể gọi từ các tầng cao hơn. Một số thành phần kỹ thuật được thiết kế để trực tiếp hỗ trợ các chức năng cơ bản của các tầng khác (chẳng hạn như cung cấp lớp cơ sở trừu tượng cho tất cả các đối tượng miền) và cung cấp các cơ chế để chúng liên kết với nhau (chẳng hạn như các cài đặt của MVC và tương tự). Một "khung kiến trúc" như vậy có tác động lớn hơn nhiều đến thiết kế các phần khác của chương trình.

</template>
</Parallel>

<BiHeading anchor="layered-architecture-s4" en="Architectural Frameworks" vi="Khung kiến trúc" />

<Parallel>
<template #en>

When infrastructure is provided in the form of SERVICES called on through interfaces, it is fairly intuitive how the layering works and how to keep the layers loosely coupled. But some technical problems call for more intrusive forms of infrastructure. Frameworks that integrate many infrastructure needs often require the other layers to be implemented in very particular ways, for example as a subclass of a framework class or with structured method signatures. (It may seem counterintuitive for a subclass to be in a layer higher than that of the parent class, but keep in mind which class reflects more knowledge of the other.) The best architectural frameworks solve complex technical problems while allowing the domain developer to concentrate on expressing a model. But frameworks can easily get in the way, either by making too many assumptions that constrain domain design choices or by making the implementation so heavyweight that development slows down.

</template>
<template #vi>

Khi hạ tầng được cung cấp dưới dạng SERVICE được gọi qua các giao diện, việc phân lớp hoạt động như thế nào và cách giữ cho các lớp kết hợp lỏng là khá trực quan. Nhưng một số vấn đề kỹ thuật đòi hỏi các dạng hạ tầng xâm nhập hơn. Các framework tích hợp nhiều nhu cầu hạ tầng thường yêu cầu các lớp khác được cài đặt theo những cách rất cụ thể, ví dụ như là một lớp con của lớp framework hoặc với các chữ ký phương thức có cấu trúc. (Có vẻ phản trực giác khi một lớp con nằm ở lớp cao hơn so với lớp cha, nhưng hãy nhớ lớp nào phản ánh nhiều kiến thức hơn về lớp kia.) Các khung kiến trúc tốt nhất giải quyết các vấn đề kỹ thuật phức tạp trong khi vẫn cho phép nhà phát triển miền tập trung vào việc biểu đạt mô hình. Nhưng các framework có thể dễ dàng gây cản trở, hoặc bằng cách đưa ra quá nhiều giả định hạn chế các lựa chọn thiết kế miền, hoặc bằng cách làm cho cài đặt nặng nề đến mức quá trình phát triển bị chậm lại.

</template>
</Parallel>

<Parallel>
<template #en>

Some form of architectural framework usually is needed (though sometimes teams choose frameworks that don't serve them well). When applying a framework, the team needs to focus on its goal: building an implementation that expresses a domain model and uses it to solve important problems. The team must seek ways of employing the framework to those ends, even if it means not using all of the framework's features. For example, early J2EE applications often implemented all domain objects as "entity beans." This approach bogged down both performance and the pace of development. Instead, current best practice is to use the J2EE framework for larger grain objects, implementing most business logic with generic Java objects. A lot of the downside of frameworks can be avoided by applying them selectively to solve difficult problems without looking for a one-size-fits-all solution. Judiciously applying only the most valuable of framework features reduces the coupling of the implementation and the framework, allowing more flexibility in later design decisions. More important, given how very complicated many of the current frameworks are to use, this minimalism helps keep the business objects readable and expressive.

</template>
<template #vi>

Thường cần một dạng khung kiến trúc nào đó (dù đôi khi các nhóm chọn framework không phục vụ tốt cho họ). Khi áp dụng framework, nhóm cần tập trung vào mục tiêu của mình: xây dựng một cài đặt biểu đạt mô hình miền và sử dụng nó để giải quyết các vấn đề quan trọng. Nhóm phải tìm cách sử dụng framework cho mục đích đó, dù điều đó có nghĩa là không sử dụng tất cả các tính năng của framework. Ví dụ, các ứng dụng J2EE đầu tiên thường cài đặt tất cả các đối tượng miền dưới dạng "entity bean." Cách tiếp cận này kéo lùi cả hiệu năng lẫn tốc độ phát triển. Thay vào đó, thực hành tốt nhất hiện nay là sử dụng framework J2EE cho các đối tượng hạt lớn hơn, cài đặt hầu hết logic nghiệp vụ với các đối tượng Java thông thường. Nhiều nhược điểm của framework có thể tránh được bằng cách áp dụng chúng có chọn lọc để giải quyết các vấn đề khó mà không tìm kiếm giải pháp một-cho-tất-cả. Chỉ áp dụng các tính năng framework có giá trị nhất một cách thận trọng sẽ giảm sự kết hợp giữa cài đặt và framework, tạo thêm sự linh hoạt trong các quyết định thiết kế sau này. Quan trọng hơn, khi nhiều framework hiện nay rất phức tạp để sử dụng, chủ nghĩa tối giản này giúp giữ cho các đối tượng nghiệp vụ dễ đọc và biểu đạt được.

</template>
</Parallel>

<Parallel>
<template #en>

Architectural frameworks and other tools will continue to evolve. Newer frameworks will automate or prefabricate more and more of the technical aspects of an application. If this is done right, application developers will increasingly concentrate their time on modeling the core business problems, greatly improving productivity and quality. But as we move in this direction, we must guard against our enthusiasm for technical solutions; elaborate frameworks can also straitjacket application developers.

</template>
<template #vi>

Các khung kiến trúc và công cụ khác sẽ tiếp tục phát triển. Các framework mới hơn sẽ tự động hóa hoặc tiền chế tạo ngày càng nhiều khía cạnh kỹ thuật của ứng dụng. Nếu điều này được thực hiện đúng, các nhà phát triển ứng dụng sẽ ngày càng tập trung thời gian vào việc mô hình hóa các vấn đề nghiệp vụ cốt lõi, cải thiện đáng kể năng suất và chất lượng. Nhưng khi chúng ta di chuyển theo hướng này, chúng ta phải cảnh giác trước sự nhiệt tình của mình đối với các giải pháp kỹ thuật; các framework phức tạp cũng có thể trói buộc các nhà phát triển ứng dụng.

</template>
</Parallel>

<BiHeading anchor="layered-architecture-s5" en="The Domain Layer Is Where the Model Lives" vi="Tầng miền là nơi mô hình tồn tại" />

<Parallel>
<template #en>

LAYERED ARCHITECTURE is used in most systems today, under various layering schemes. Many styles of development can also benefit from layering. However, domain-driven design requires only one particular layer to exist.

</template>
<template #vi>

KIẾN TRÚC PHÂN LỚP được sử dụng trong hầu hết các hệ thống ngày nay, dưới nhiều sơ đồ phân lớp khác nhau. Nhiều phong cách phát triển cũng có thể được hưởng lợi từ phân lớp. Tuy nhiên, thiết kế hướng miền chỉ yêu cầu một lớp cụ thể tồn tại.

</template>
</Parallel>

<Parallel>
<template #en>

The domain model is a set of concepts. The "domain layer" is the manifestation of that model and all directly related design elements. The design and implementation of business logic constitute the domain layer. In a MODEL-DRIVEN DESIGN, the software constructs of the domain layer mirror the model concepts.

</template>
<template #vi>

Mô hình miền là một tập hợp các khái niệm. "Tầng miền" là sự hiện thân của mô hình đó và tất cả các phần tử thiết kế liên quan trực tiếp. Thiết kế và cài đặt logic nghiệp vụ cấu thành tầng miền. Trong THIẾT KẾ HƯỚNG MÔ HÌNH, các cấu trúc phần mềm của tầng miền phản ánh các khái niệm mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

It is not practical to achieve that correspondence when the domain logic is mixed with other concerns of the program. Isolating the domain implementation is a prerequisite for domain-driven design.

</template>
<template #vi>

Việc đạt được sự tương ứng đó là không thực tế khi logic miền bị trộn lẫn với các mối quan tâm khác của chương trình. Cô lập cài đặt miền là điều kiện tiên quyết cho thiết kế hướng miền.

</template>
</Parallel>
