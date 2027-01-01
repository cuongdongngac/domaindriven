---
title: "MODULES (A.K.A. PACKAGES)"
description: "Module — đóng gói"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Service — dịch vụ miền</span><span class=\"nav-en\">SERVICES</span></span>"
  link: "/ch05/services"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Paradigm mô hình hóa</span><span class=\"nav-en\">Modeling Paradigms</span></span>"
  link: "/ch05/modeling-paradigms"
---

<BiHeading anchor="modules-a-k-a-packages" en="MODULES (A.K.A. PACKAGES)" vi="Module — đóng gói" />

<Parallel>
<template #en>

MODULES are an old, established design element. There are technical considerations, but cognitive overload is the primary motivation for modularity. MODULES give people two views of the model: They can look at detail within a MODULE without being overwhelmed by the whole, or they can look at relationships between MODULES in views that exclude interior detail.

</template>
<template #vi>

MODULE là một phần tử thiết kế cũ, đã được xác lập. Có những cân nhắc kỹ thuật, nhưng quá tải nhận thức mới là động lực chính cho tính modular. MODULE cho phép người ta hai góc nhìn về model: họ có thể nhìn vào chi tiết bên trong một MODULE mà không bị choáng ngợp bởi toàn bộ, hoặc họ có thể nhìn vào các mối quan hệ giữa các MODULE trong các góc nhìn loại trừ chi tiết nội bộ.

</template>
</Parallel>

<Parallel>
<template #en>

The MODULES in the domain layer should emerge as a meaningful part of the model, telling the story of the domain on a larger scale.

</template>
<template #vi>

Các MODULE trong tầng miền nên xuất hiện như một phần có ý nghĩa của model, kể câu chuyện về domain ở quy mô lớn hơn.

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

&lt;!-- formula-not-decoded -->

</template>
</Parallel>

<Parallel>
<template #en>

Everyone uses MODULES, but few treat them as a full-fledged part of the model. Code gets broken down into all sorts of categories, from aspects of the technical architecture to developers' work assignments. Even developers who refactor a lot tend to content themselves with MODULES conceived early in the project.

</template>
<template #vi>

Mọi người đều dùng MODULE, nhưng ít người xem chúng là một phần đầy đủ của model. Code bị phân chia thành đủ loại danh mục, từ các khía cạnh của kiến trúc kỹ thuật đến phân công công việc của các lập trình viên. Ngay cả các lập trình viên tái cấu trúc nhiều cũng có xu hướng bằng lòng với các MODULE được nghĩ ra từ sớm trong dự án.

</template>
</Parallel>

<Parallel>
<template #en>

It is a truism that there should be low coupling between MODULES and high cohesion within them. Explanations of coupling and cohesion tend to make them sound like technical metrics, to be judged mechanically based on the distributions of associations and interactions. Yet it isn't just code being divided into MODULES, but concepts. There is a limit to how many things a person can think about at once (hence low coupling). Incoherent fragments of ideas are as hard to understand as an undifferentiated soup of ideas (hence high cohesion).

</template>
<template #vi>

Đây là điều hiển nhiên rằng nên có kết hợp lỏng giữa các MODULE và tính gắn kết cao bên trong chúng. Các giải thích về kết hợp và gắn kết có xu hướng làm cho chúng nghe giống như các số liệu kỹ thuật, cần được đánh giá cơ học dựa trên sự phân bổ của các association và tương tác. Thế nhưng không chỉ code được chia thành MODULE, mà còn là các khái niệm. Có một giới hạn về số thứ mà một người có thể nghĩ cùng một lúc (do đó kết hợp lỏng). Các mảnh vỡ ý tưởng rời rạc cũng khó hiểu không kém một mớ ý tưởng hỗn độn (do đó tính gắn kết cao).

</template>
</Parallel>

<Parallel>
<template #en>

Low coupling and high cohesion are general design principles that apply as much to individual objects as to MODULES, but they are particularly important at this larger grain of modeling and design. These terms have been around for a long time; one patterns-style explanation can be found in Larman 1998.

</template>
<template #vi>

Kết hợp lỏng và tính gắn kết cao là các nguyên tắc thiết kế chung áp dụng cho cả đối tượng riêng lẻ cũng như MODULE, nhưng chúng đặc biệt quan trọng ở mức độ chi tiết lớn hơn này của mô hình hóa và thiết kế. Các thuật ngữ này đã tồn tại từ lâu; một giải thích theo kiểu pattern có thể tìm thấy trong Larman 1998.

</template>
</Parallel>

<Parallel>
<template #en>

Whenever two model elements are separated into different modules, the relationships between them become less direct than they were, which increases the overhead of understanding their place in the design. Low coupling between MODULES minimizes this cost, and makes it possible to analyze the contents of one MODULE with a minimum of reference to others that interact.

</template>
<template #vi>

Bất cứ khi nào hai phần tử model được tách thành các MODULE khác nhau, các mối quan hệ giữa chúng trở nên kém trực tiếp hơn so với trước, điều này tăng chi phí để hiểu vị trí của chúng trong thiết kế. Kết hợp lỏng giữa các MODULE giảm thiểu chi phí này, và làm cho việc phân tích nội dung của một MODULE với ít tham chiếu nhất đến các MODULE khác tương tác trở nên khả thi.

</template>
</Parallel>

<Parallel>
<template #en>

At the same time, the elements of a good model have synergy, and well-chosen MODULES bring together elements of the model with particularly rich conceptual relationships. This high cohesion of objects with related responsibilities allows modeling and design work to concentrate within a single MODULE, a scale of complexity a human mind can easily handle.

</template>
<template #vi>

Đồng thời, các phần tử của một model tốt có sức mạnh cộng hưởng, và các MODULE được chọn tốt tập hợp các phần tử của model với các quan hệ khái niệm đặc biệt phong phú. Tính gắn kết cao này của các đối tượng với các trách nhiệm liên quan cho phép công việc mô hình hóa và thiết kế tập trung trong một MODULE duy nhất, một mức độ phức tạp mà tâm trí con người có thể dễ dàng xử lý.

</template>
</Parallel>

<Parallel>
<template #en>

MODULES and the smaller elements should coevolve, but typically they do not. MODULES are chosen to organize an early form of the objects. After that, the objects tend to change in ways that keep them in the bounds of the existing MODULE definition. Refactoring MODULES is more work and more disruptive than refactoring classes, and probably can't be as frequent. But just as model objects tend to start out naive and concrete and then gradually transform to reveal deeper insight, MODULES can become subtle and abstract. Letting the MODULES reflect changing understanding of the domain will also allow more freedom for the objects within them to evolve.

</template>
<template #vi>

MODULE và các phần tử nhỏ hơn nên đồng tiến hóa, nhưng thường thì không. MODULE được chọn để tổ chức dạng sơ khai của các đối tượng. Sau đó, các đối tượng có xu hướng thay đổi theo những cách giữ chúng trong ranh giới của định nghĩa MODULE hiện có. Tái cấu trúc MODULE là công việc nhiều hơn và gây rối hơn so với tái cấu trúc class, và có lẽ không thể thường xuyên như vậy. Nhưng cũng như các model object có xu hướng bắt đầu ngây thơ và cụ thể rồi dần dần chuyển hóa để tiết lộ hiểu biết sâu sắc hơn, MODULE cũng có thể trở nên tinh tế và trừu tượng. Để MODULE phản ánh sự hiểu biết thay đổi về domain cũng sẽ cho phép các đối tượng trong chúng tự do phát triển hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Like everything else in a domain-driven design, MODULES are a communications mechanism. The meaning of the objects being partitioned needs to drive the choice of MODULES. When you place some classes together in a MODULE, you are telling the next developer who looks at your design to think about them together. If your model is telling a story, the MODULES are chapters. The name of the MODULE conveys its meaning. These names enter the UBIQUITOUS LANGUAGE. "Now let's talk about the 'customer' module," you might say to a business expert, and the context is set for your conversation.

</template>
<template #vi>

Giống như mọi thứ khác trong thiết kế hướng miền, MODULE là một cơ chế truyền thông. Ý nghĩa của các đối tượng được phân chia cần phải dẫn dắt việc chọn MODULE. Khi bạn đặt một số class lại với nhau trong một MODULE, bạn đang nói với lập trình viên tiếp theo nhìn vào thiết kế của bạn hãy nghĩ về chúng cùng nhau. Nếu model của bạn đang kể một câu chuyện, thì MODULE là các chương. Tên của MODULE truyền đạt ý nghĩa của nó. Những cái tên này đi vào ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE). "Bây giờ hãy nói về module 'khách hàng'," bạn có thể nói với chuyên gia nghiệp vụ, và bối cảnh cho cuộc trò chuyện của bạn được thiết lập.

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

Choose MODULES that tell the story of the system and contain a cohesive set of concepts. This often yields low coupling between MODULES, but if it doesn't, look for a way to change the model to disentangle the concepts, or search for an overlooked concept that might be the basis of a MODULE that would bring the elements together in a meaningful way. Seek low coupling in the sense of concepts that can be understood and reasoned about independently of each other. Refine the model until it partitions according to highlevel domain concepts and the corresponding code is decoupled as well.

</template>
<template #vi>

Chọn MODULE kể câu chuyện của hệ thống và chứa một tập hợp các khái niệm gắn kết. Điều này thường mang lại kết hợp lỏng giữa các MODULE, nhưng nếu không, hãy tìm cách thay đổi model để gỡ rối các khái niệm, hoặc tìm kiếm một khái niệm bị bỏ qua có thể là cơ sở của một MODULE sẽ tập hợp các phần tử lại theo cách có ý nghĩa. Tìm kiếm kết hợp lỏng theo nghĩa các khái niệm có thể được hiểu và lập luận về chúng độc lập với nhau. Tinh chỉnh model cho đến khi nó phân chia theo các khái niệm domain cấp cao và mã tương ứng cũng được tách rời.

</template>
</Parallel>

<Parallel>
<template #en>

Give the MODULES names that become part of the UBIQUITOUS LANGUAGE. MODULES and their names should reflect insight into the domain.

</template>
<template #vi>

Đặt tên cho MODULE trở thành một phần của ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE). MODULE và tên của chúng nên phản ánh hiểu biết về domain.

</template>
</Parallel>

<Parallel>
<template #en>

Looking at conceptual relationships is not an alternative to technical measures. They are different levels of the same issue, and both have to be accomplished. But model-focused thinking produces a deeper solution, rather than an incidental one. And when there has to be a trade-off, it is best to go with the conceptual clarity, even if it means more references between MODULES or occasional ripple effects when changes are made to a MODULE. Developers can handle these problems if they understand the story the model is telling them.

</template>
<template #vi>

Nhìn vào các mối quan hệ khái niệm không phải là thay thế cho các biện pháp kỹ thuật. Chúng là các cấp độ khác nhau của cùng một vấn đề, và cả hai đều phải được thực hiện. Nhưng tư duy tập trung vào model tạo ra giải pháp sâu sắc hơn, chứ không phải ngẫu nhiên. Và khi cần phải đánh đổi, tốt nhất là đi theo sự rõ ràng khái niệm, dù điều đó có nghĩa là nhiều tham chiếu hơn giữa các MODULE hoặc các hiệu ứng lan truyền không thường xuyên khi thay đổi được thực hiện cho một MODULE. Các lập trình viên có thể xử lý những vấn đề này nếu họ hiểu câu chuyện mà model đang kể cho họ.

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

&lt;!-- formula-not-decoded -->

</template>
</Parallel>

<BiHeading anchor="modules-a-k-a-packages-s1" en="Agile MODULES" vi="MODULE linh hoạt (Agile MODULES)" />

<Parallel>
<template #en>

MODULES need to coevolve with the rest of the model. This means refactoring MODULES right along with the model and code. But this refactoring often doesn't happen. Changing MODULES tends to require widespread updates to the code. Such changes can be disruptive to team communication and can even throw a monkey wrench into development tools, such as source code control systems. As a result, MODULE structures and names often reflect much earlier forms of the model than the classes do.

</template>
<template #vi>

MODULE cần đồng tiến hóa với phần còn lại của model. Điều này có nghĩa là tái cấu trúc MODULE cùng với model và code. Nhưng việc tái cấu trúc này thường không xảy ra. Thay đổi MODULE có xu hướng đòi hỏi cập nhật rộng rãi trong code. Những thay đổi như vậy có thể gây rối cho giao tiếp nhóm và thậm chí có thể gây ra sự cố trong các công cụ phát triển, như hệ thống kiểm soát mã nguồn. Kết quả là, cấu trúc và tên MODULE thường phản ánh các dạng sớm hơn nhiều của model so với các class.

</template>
</Parallel>

<Parallel>
<template #en>

Inevitable early mistakes in MODULE choices lead to high coupling, which makes it hard to refactor. The lack of refactoring just keeps increasing the inertia. It can only be overcome by biting the bullet and reorganizing MODULES based on experience of where the trouble spots lie.

</template>
<template #vi>

Những sai lầm không tránh khỏi ban đầu trong việc chọn MODULE dẫn đến kết hợp chặt, khiến việc tái cấu trúc trở nên khó khăn. Việc thiếu tái cấu trúc chỉ tiếp tục tăng sức ì. Nó chỉ có thể bị khắc phục bằng cách chấp nhận khó khăn và tổ chức lại MODULE dựa trên kinh nghiệm về các điểm gặp rắc rối.

</template>
</Parallel>

<Parallel>
<template #en>

Some development tools and programming systems exacerbate the problem. Whatever development technology the implementation will be based on, we need to look for ways of minimizing the work of refactoring MODULES, and minimizing clutter in communicating to other developers.

</template>
<template #vi>

Một số công cụ phát triển và hệ thống lập trình làm trầm trọng thêm vấn đề. Bất kể công nghệ phát triển mà cài đặt sẽ dựa trên, chúng ta cần tìm cách giảm thiểu công việc tái cấu trúc MODULE, và giảm thiểu sự lộn xộn trong việc giao tiếp với các lập trình viên khác.

</template>
</Parallel>

<BiHeading anchor="modules-a-k-a-packages-s2" en="Example" vi="Ví dụ" />

<BiHeading anchor="modules-a-k-a-packages-s3" en="Package Coding Conventions in Java" vi="Quy ước mã hóa Package trong Java" />

<Parallel>
<template #en>

In Java, imports (dependencies) must be declared in some individual class. A modeler probably thinks of packages as depending on other packages, but this can't be stated in Java. Common coding conventions encourage the import of specific classes, resulting in code like this:

</template>
<template #vi>

Trong Java, các import (phụ thuộc) phải được khai báo trong một class riêng lẻ nào đó. Người mô hình hóa có lẽ nghĩ về các package như phụ thuộc vào các package khác, nhưng điều này không thể phát biểu trong Java. Các quy ước mã hóa phổ biến khuyến khích import các class cụ thể, dẫn đến code như thế này:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
ClassA1 import packageB.ClassB1;
import packageB.ClassB2;
import packageB.ClassB3;
import packageC.ClassC1;
import packageC.ClassC2;
import packageC.ClassC3;
. . .
```

<Parallel>
<template #en>

In Java, unfortunately, there is no escape from importing into individual classes, but you can at least import entire packages at a time, reflecting the intention that packages are highly cohesive units while simultaneously reducing the effort of changing package names.

</template>
<template #vi>

Trong Java, thật không may, không thể thoát khỏi việc import vào các class riêng lẻ, nhưng bạn có thể ít nhất import toàn bộ package một lần, phản ánh ý định rằng package là các đơn vị gắn kết cao trong khi đồng thời giảm thiểu nỗ lực thay đổi tên package.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
ClassA1 import packageB.*;
import packageC.*;
. . .
```

<Parallel>
<template #en>

True, this technique means mixing two scales (classes depend on packages), but it communicates more than the previous voluminous list of classes-it conveys the intent to create a dependency on particular MODULES.

</template>
<template #vi>

Đúng, kỹ thuật này có nghĩa là pha trộn hai quy mô (class phụ thuộc vào package), nhưng nó truyền đạt nhiều hơn danh sách dài các class trước đó — nó truyền tải ý định tạo ra phụ thuộc vào các MODULE cụ thể.

</template>
</Parallel>

<Parallel>
<template #en>

If an individual class really does depend on a specific class in another package, and the local MODULE doesn't seem to have a conceptual dependency on the other MODULE, then maybe a class should be moved, or the MODULES themselves should be reconsidered.

</template>
<template #vi>

Nếu một class riêng lẻ thực sự phụ thuộc vào một class cụ thể trong package khác, và MODULE cục bộ dường như không có phụ thuộc khái niệm vào MODULE kia, thì có lẽ một class nên được di chuyển, hoặc bản thân các MODULE nên được xem xét lại.

</template>
</Parallel>

<BiHeading anchor="modules-a-k-a-packages-s4" en="The Pitfalls of Infrastructure-Driven Packaging" vi="Những bẫy của việc đóng gói dựa trên hạ tầng" />

<Parallel>
<template #en>

Strong forces on our packaging decisions come from technical frameworks. Some of these are helpful, while others need to be resisted.

</template>
<template #vi>

Những lực mạnh đối với các quyết định đóng gói của chúng ta đến từ các khung kỹ thuật. Một số trong số này hữu ích, trong khi số khác cần phải chống lại.

</template>
</Parallel>

<Parallel>
<template #en>

An example of a very useful framework standard is the enforcement of LAYERED ARCHITECTURE by placing infrastructure and user interface code into separate groups of packages, leaving the domain layer physically separated into its own set of packages.

</template>
<template #vi>

Một ví dụ về tiêu chuẩn khung rất hữu ích là việc thực thi KIẾN TRÚC PHÂN LỚP bằng cách đặt mã hạ tầng và giao diện người dùng vào các nhóm package riêng biệt, để tầng miền tách biệt vật lý thành tập hợp package riêng của nó.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, tiered architectures can fragment the implementation of the model objects. Some frameworks create tiers by spreading the responsibilities of a single domain object across multiple objects and then placing those objects in separate packages. For example, with J2EE a common practice is to place data and data access into an "entity bean" while placing associated business logic into a "session bean." In addition to the increased implementation complexity of each component, the separation immediately robs an object model of cohesion. One of the most fundamental concepts of objects is to encapsulate data with the logic that operates on that data. This kind of tiered implementation is not fatal, because both components can be viewed as together constituting the implementation of a single model element, but to make matters worse, the entity and session beans are often separated into different packages. At that point, viewing the various objects and mentally fitting them back together as a single conceptual ENTITY is just too much effort. We lose the connection between the model and design. Best practice is to use EJBs at a larger grain than ENTITY objects, reducing the downside of separating tiers. But fine-grain objects are often split into tiers also.

</template>
<template #vi>

Mặt khác, các kiến trúc theo tầng có thể phân mảnh cài đặt của các đối tượng model. Một số framework tạo ra các tầng bằng cách trải rộng trách nhiệm của một đối tượng domain duy nhất qua nhiều đối tượng rồi đặt những đối tượng đó vào các package riêng biệt. Ví dụ, với J2EE một thực hành phổ biến là đặt dữ liệu và truy cập dữ liệu vào "entity bean" trong khi đặt logic nghiệp vụ liên quan vào "session bean." Ngoài sự phức tạp cài đặt tăng lên của từng thành phần, sự tách biệt ngay lập tức cướp đi tính gắn kết của object model. Một trong những khái niệm cơ bản nhất của đối tượng là đóng gói dữ liệu với logic vận hành trên dữ liệu đó. Loại cài đặt theo tầng này không gây tử vong, vì cả hai thành phần có thể được xem cùng nhau tạo thành cài đặt của một phần tử model duy nhất, nhưng để làm mọi thứ tệ hơn, entity và session bean thường được tách thành các package khác nhau. Lúc đó, nhìn vào các đối tượng khác nhau và ghép chúng lại trong tâm trí thành một ENTITY khái niệm duy nhất là quá nhiều nỗ lực. Chúng ta mất kết nối giữa model và thiết kế. Thực hành tốt nhất là sử dụng EJB ở độ chi tiết lớn hơn so với đối tượng ENTITY, giảm thiểu nhược điểm của việc tách tầng. Nhưng các đối tượng chi tiết thường cũng bị chia thành các tầng.

</template>
</Parallel>

<Parallel>
<template #en>

For example, I encountered these problems on a rather intelligently run project in which each conceptual object was actually broken into four tiers. Each division had a good rationale. The first tier was a data persistence layer, handling mapping and access to the relational database. Then came a layer that handled behavior intrinsic to the object in all situations. Next was a layer for superimposing applicationspecific functionality. The fourth tier was meant as a public interface, decoupled from all the implementation below. This scheme was a bit too complicated, but the layers were well defined and there was some tidiness to the separation of concerns. We could have lived with mentally connecting all the physical objects making up one conceptual object. The separation of aspects even helped at times. In particular, having the persistence code moved out removed a lot of clutter.

</template>
<template #vi>

Ví dụ, tôi đã gặp những vấn đề này trong một dự án được điều hành khá thông minh, trong đó mỗi đối tượng khái niệm thực sự được chia thành bốn tầng. Mỗi bộ phận có lý do chính đáng. Tầng đầu tiên là lớp bền vững dữ liệu, xử lý ánh xạ và truy cập vào cơ sở dữ liệu quan hệ. Tiếp theo là lớp xử lý hành vi cố hữu cho đối tượng trong mọi tình huống. Tiếp theo là lớp để áp đặt chức năng dành riêng cho ứng dụng. Tầng thứ tư được xem là giao diện công khai, tách rời với tất cả cài đặt bên dưới. Sơ đồ này hơi quá phức tạp, nhưng các lớp được định nghĩa rõ ràng và có sự gọn gàng nhất định trong việc tách biệt các mối quan tâm. Chúng ta đã có thể sống với việc kết nối trong tâm trí tất cả các đối tượng vật lý tạo nên một đối tượng khái niệm. Việc tách biệt các khía cạnh thậm chí đã giúp ích đôi khi. Đặc biệt, việc chuyển mã bền vững ra ngoài đã loại bỏ được nhiều sự lộn xộn.

</template>
</Parallel>

<Parallel>
<template #en>

But on top of all this, the framework required each tier to be in a separate set of packages, named according to a convention that identified the tier. This took up all the mental room for partitioning. As a result, domain developers tended to avoid making too many MODULES (each of which was multiplied by four) and hardly ever changed one, because the effort of refactoring a MODULE was prohibitive.

</template>
<template #vi>

Nhưng trên tất cả những điều này, framework yêu cầu mỗi tầng phải nằm trong một tập hợp package riêng biệt, được đặt tên theo quy ước xác định tầng. Điều này chiếm hết không gian tinh thần cho việc phân chia. Kết quả là, các lập trình viên domain có xu hướng tránh tạo quá nhiều MODULE (mỗi MODULE được nhân lên bốn lần) và hầu như không bao giờ thay đổi một MODULE nào, vì nỗ lực tái cấu trúc MODULE là quá tốn kém.

</template>
</Parallel>

<Parallel>
<template #en>

Worse, hunting down all the data and behavior that defined a single conceptual class was so difficult (combined with the indirectness of the layering) that developers didn't have much mental space left to think about models. The application was delivered, but with an anemic domain model that basically fulfilled the database access requirements of the application, with behavior supplied by a few SERVICES. The leverage that should have derived from MODEL-DRIVEN DESIGN was limited because the code did not transparently reveal the model and allow a developer to work with it.

</template>
<template #vi>

Tệ hơn nữa, việc tìm kiếm tất cả dữ liệu và hành vi xác định một class khái niệm duy nhất rất khó khăn (kết hợp với tính gián tiếp của việc phân lớp) đến mức các lập trình viên không còn nhiều không gian tinh thần để nghĩ về model. Ứng dụng đã được giao, nhưng với một domain model thiếu máu về cơ bản chỉ đáp ứng các yêu cầu truy cập cơ sở dữ liệu của ứng dụng, với hành vi được cung cấp bởi một vài SERVICE. Đòn bẩy lẽ ra phải xuất phát từ thiết kế hướng mô hình bị hạn chế vì code không tiết lộ model một cách trong suốt và cho phép lập trình viên làm việc với nó.

</template>
</Parallel>

<Parallel>
<template #en>

This kind of framework design is attempting to address two legitimate issues. One is the logical division of concerns: One object has responsibility for database access, another for business logic, and so on. Such divisions make it easier to understand the functioning of each tier (on a technical level) and make it easier to switch out layers. The trouble is that the cost to application development is not recognized. This is not a book on framework design, so I won't go into alternative solutions to that problem, but they do exist. And even if there were no options, it would be better to trade off these benefits for a more cohesive domain layer.

</template>
<template #vi>

Loại thiết kế framework này đang cố gắng giải quyết hai vấn đề hợp lệ. Một là phân chia logic các mối quan tâm: Một đối tượng có trách nhiệm truy cập cơ sở dữ liệu, đối tượng khác cho logic nghiệp vụ, v.v. Những phân chia như vậy giúp dễ hiểu chức năng của mỗi tầng (ở mức độ kỹ thuật) và giúp dễ dàng chuyển đổi các lớp. Rắc rối là chi phí cho việc phát triển ứng dụng không được nhận ra. Đây không phải là sách về thiết kế framework, nên tôi sẽ không đi vào các giải pháp thay thế cho vấn đề đó, nhưng chúng tồn tại. Và ngay cả khi không có lựa chọn nào, sẽ tốt hơn khi đánh đổi những lợi ích này để có tầng miền gắn kết hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The other motivation for these packaging schemes is the distribution of tiers. This could be a strong argument if the code actually got deployed on different servers. Usually it does not. The flexibility is sought just in case it is needed. On a project that hopes to get leverage from MODEL-DRIVEN DESIGN, this sacrifice is too great unless it solves an immediate and pressing problem.

</template>
<template #vi>

Động lực khác cho các sơ đồ đóng gói này là phân phối các tầng. Đây có thể là một lập luận mạnh mẽ nếu code thực sự được triển khai trên các máy chủ khác nhau. Thường thì không. Sự linh hoạt được tìm kiếm chỉ trong trường hợp cần thiết. Trong một dự án hy vọng tận dụng thiết kế hướng mô hình, sự hi sinh này quá lớn trừ khi nó giải quyết một vấn đề ngay lập tức và cấp bách.

</template>
</Parallel>

<Parallel>
<template #en>

Elaborate technically driven packaging schemes impose two costs.

</template>
<template #vi>

Các sơ đồ đóng gói được thúc đẩy kỹ thuật phức tạp áp đặt hai chi phí.

</template>
</Parallel>

<Parallel>
<template #en>

- If the framework's partitioning conventions pull apart the elements implementing the conceptual objects, the code no longer reveals the model.
- There is only so much partitioning a mind can stitch back together, and if the framework uses it all up, the domain developers lose their ability to chunk the model into meaningful pieces.

</template>
<template #vi>

- Nếu các quy ước phân chia của framework kéo tách các phần tử cài đặt các đối tượng khái niệm, code không còn tiết lộ model nữa.
- Chỉ có bao nhiêu phân chia mà tâm trí có thể ghép lại, và nếu framework dùng hết, các lập trình viên domain mất khả năng phân chia model thành các phần có ý nghĩa.

</template>
</Parallel>

<Parallel>
<template #en>

It is best to keep things simple. Choose a minimum of technical partitioning rules that are essential to the technical environment or actually aid development. For example, decoupling complicated data persistence code from the behavioral aspects of the objects may make refactoring easier.

</template>
<template #vi>

Tốt nhất là giữ mọi thứ đơn giản. Chọn tối thiểu các quy tắc phân chia kỹ thuật cần thiết cho môi trường kỹ thuật hoặc thực sự hỗ trợ phát triển. Ví dụ, tách rời mã bền vững dữ liệu phức tạp khỏi các khía cạnh hành vi của đối tượng có thể làm cho việc tái cấu trúc dễ dàng hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Unless there is a real intention to distribute code on different servers, keep all the code that implements a single conceptual object in the same MODULE, if not the same object.

</template>
<template #vi>

Trừ khi có ý định thực sự là phân phối code trên các máy chủ khác nhau, hãy giữ tất cả code cài đặt một đối tượng khái niệm duy nhất trong cùng một MODULE, nếu không phải cùng một đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

We could have come to the same conclusion by drawing on the old standard, "high cohesion/low coupling." The connections between an "object" implementing the business logic and the one responsible for database access are so extensive that the coupling is very high.

</template>
<template #vi>

Chúng ta có thể đã đến kết luận tương tự bằng cách dựa vào tiêu chuẩn cũ, "tính gắn kết cao/kết hợp lỏng." Các kết nối giữa một "đối tượng" cài đặt logic nghiệp vụ và đối tượng chịu trách nhiệm truy cập cơ sở dữ liệu rất rộng rãi đến mức kết hợp là rất chặt.

</template>
</Parallel>

<Parallel>
<template #en>

There are other pitfalls where framework design or just conventions of a company or project can undermine MODEL-DRIVEN DESIGN by obscuring the natural cohesion of the domain objects, but the bottom line is the same. The restrictions, or just the large number of required packages, rules out the use of other packaging schemes that are tailored to the needs of the domain model.

</template>
<template #vi>

Có những bẫy khác khi thiết kế framework hoặc chỉ các quy ước của công ty hay dự án có thể làm suy yếu thiết kế hướng mô hình bằng cách che khuất tính gắn kết tự nhiên của các đối tượng domain, nhưng điểm mấu chốt là như nhau. Các hạn chế, hay chỉ là số lượng lớn các package được yêu cầu, loại trừ việc sử dụng các sơ đồ đóng gói khác được điều chỉnh theo nhu cầu của domain model.

</template>
</Parallel>

<Parallel>
<template #en>

Use packaging to separate the domain layer from other code. Otherwise, leave as much freedom as possible to the domain developers to package the domain objects in ways that support their model and design choices.

</template>
<template #vi>

Sử dụng đóng gói để tách tầng miền khỏi các mã khác. Ngoài ra, để lại càng nhiều tự do càng tốt cho các lập trình viên domain để đóng gói các đối tượng domain theo những cách hỗ trợ model và các lựa chọn thiết kế của họ.

</template>
</Parallel>

<Parallel>
<template #en>

One exception arises when code is generated based on a declarative design (discussed in Chapter 10). In that case, the developers do not need to read the code, and it is better to put it into a separate package so that it is out of the way, not cluttering up the design elements developers actually have to work with.

</template>
<template #vi>

Một ngoại lệ phát sinh khi code được tạo ra dựa trên một thiết kế khai báo (thảo luận trong Chương 10). Trong trường hợp đó, các lập trình viên không cần đọc code, và tốt hơn là đặt nó vào một package riêng biệt để nó không cản trở, không lộn xộn các phần tử thiết kế mà lập trình viên thực sự phải làm việc với.

</template>
</Parallel>

<Parallel>
<template #en>

Modularity becomes more critical as the design gets bigger and more complex. This section presents the basic considerations. Much of Part IV, "Strategic Design," provides approaches to packaging and breaking down big models and designs, and ways to give people focal points to guide understanding.

</template>
<template #vi>

Tính modular trở nên quan trọng hơn khi thiết kế ngày càng lớn và phức tạp hơn. Phần này trình bày các cân nhắc cơ bản. Phần lớn Phần IV, "Thiết kế chiến lược," cung cấp các cách tiếp cận để đóng gói và phân tách các model và thiết kế lớn, và các cách để cho mọi người các điểm tập trung để hướng dẫn sự hiểu biết.

</template>
</Parallel>

<Parallel>
<template #en>

Each concept from the domain model should be reflected in an element of implementation. The ENTITIES, VALUE OBJECTS, and their associations, along with a few domain SERVICES and the organizing MODULES, are points of direct correspondence between the implementation and the model. The objects, pointers, and retrieval mechanisms in the implementation must map to model elements straightforwardly, obviously. If they do not, clean up the code, go back and change the model, or both.

</template>
<template #vi>

Mỗi khái niệm từ domain model nên được phản ánh trong một phần tử cài đặt. ENTITY, VALUE OBJECT và các association của chúng, cùng với một vài domain SERVICE và các MODULE tổ chức, là các điểm tương ứng trực tiếp giữa cài đặt và model. Các đối tượng, con trỏ và cơ chế truy xuất trong cài đặt phải ánh xạ đến các phần tử model một cách trực tiếp, rõ ràng. Nếu không, hãy dọn dẹp code, quay lại và thay đổi model, hoặc cả hai.

</template>
</Parallel>

<Parallel>
<template #en>

Resist the temptation to add anything to the domain objects that does not closely relate to the concepts they represent. These design elements have their job to do: they express the model. There are other domain-related responsibilities that must be carried out and other data that must be managed in order to make the system work, but they don't belong in these objects. In Chapter 6, I will discuss some supporting objects that fulfill the technical responsibilities of the domain layer, such as defining database searches and encapsulating complex object creation.

</template>
<template #vi>

Chống lại sự cám dỗ thêm bất cứ điều gì vào các đối tượng domain không liên quan chặt chẽ đến các khái niệm chúng đại diện. Các phần tử thiết kế này có công việc của chúng: chúng biểu đạt model. Có các trách nhiệm liên quan đến domain khác phải được thực hiện và dữ liệu khác phải được quản lý để hệ thống hoạt động, nhưng chúng không thuộc về các đối tượng này. Trong Chương 6, tôi sẽ thảo luận về một số đối tượng hỗ trợ thực hiện các trách nhiệm kỹ thuật của tầng miền, như định nghĩa tìm kiếm cơ sở dữ liệu và đóng gói việc tạo đối tượng phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

The four patterns in this chapter provide the building blocks for an object model. But MODEL-DRIVEN DESIGN does not necessarily mean forcing everything into an object mold. There are also other model paradigms supported by tools, such as rules engines. Projects have to make pragmatic trade-offs between them. These other tools and techniques are means to the end of a MODEL-DRIVEN DESIGN, not alternatives to it.

</template>
<template #vi>

Bốn pattern trong chương này cung cấp các khối xây dựng cho object model. Nhưng thiết kế hướng mô hình không nhất thiết có nghĩa là ép mọi thứ vào khuôn đối tượng. Cũng có các paradigm model khác được hỗ trợ bởi các công cụ, như các công cụ quy tắc (rules engines). Các dự án phải thực hiện các đánh đổi thực dụng giữa chúng. Những công cụ và kỹ thuật khác này là phương tiện để đạt được mục tiêu thiết kế hướng mô hình, không phải là các thay thế cho nó.

</template>
</Parallel>
