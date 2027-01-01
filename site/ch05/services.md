---
title: "SERVICES"
description: "Service — dịch vụ miền"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Value Object — đối tượng giá trị</span><span class=\"nav-en\">VALUE OBJECTS</span></span>"
  link: "/ch05/value-objects"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Module — đóng gói</span><span class=\"nav-en\">MODULES (A.K.A. PACKAGES)</span></span>"
  link: "/ch05/modules-a-k-a-packages"
---

<BiHeading anchor="services" en="SERVICES" vi="Service — dịch vụ miền" />

<img class="fig-inline" src="/figs/ch05/misc-016.png" alt="illustration" />

<Parallel>
<template #en>

Sometimes, it just isn't a thing.

</template>
<template #vi>

Đôi khi, nó không phải là một thứ gì đó.

</template>
</Parallel>

<Parallel>
<template #en>

In some cases, the clearest and most pragmatic design includes operations that do not conceptually belong to any object. Rather than force the issue, we can follow the natural contours of the problem space and include SERVICES explicitly in the model.

</template>
<template #vi>

Trong một số trường hợp, thiết kế rõ ràng và thực tế nhất bao gồm các thao tác mà về mặt khái niệm không thuộc về bất kỳ đối tượng nào. Thay vì ép buộc vấn đề, chúng ta có thể đi theo đường nét tự nhiên của không gian vấn đề và đưa SERVICE vào model một cách rõ ràng.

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

There are important domain operations that can't find a natural home in an ENTITY or VALUE OBJECT. Some of these are intrinsically activities or actions, not things, but since our modeling paradigm is objects, we try to fit them into objects anyway.

</template>
<template #vi>

Có những thao tác domain quan trọng không thể tìm thấy chỗ ở tự nhiên trong một ENTITY hay VALUE OBJECT. Một số trong số này về bản chất là các hoạt động hay hành động, không phải là thứ gì đó, nhưng vì paradigm mô hình hóa của chúng ta là các đối tượng, chúng ta vẫn cố gắng nhét chúng vào các đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

Now, the more common mistake is to give up too easily on fitting the behavior into an appropriate object, gradually slipping toward procedural programming. But when we force an operation into an object that doesn't fit the object's definition, the object loses its conceptual clarity and becomes hard to understand or refactor. Complex operations can easily swamp a simple object, obscuring its role. And because these operations often draw together many domain objects, coordinating them and putting them into action, the added responsibility will create dependencies on all those objects, tangling concepts that could be understood independently.

</template>
<template #vi>

Bây giờ, lỗi phổ biến hơn là từ bỏ quá dễ dàng khi cố gắng đặt hành vi vào một đối tượng thích hợp, dần dần trượt về lập trình thủ tục. Nhưng khi chúng ta ép một thao tác vào một đối tượng không phù hợp với định nghĩa của đối tượng, đối tượng mất đi sự rõ ràng khái niệm và trở nên khó hiểu hay tái cấu trúc. Các thao tác phức tạp có thể dễ dàng nhấn chìm một đối tượng đơn giản, che khuất vai trò của nó. Và vì những thao tác này thường kéo nhiều đối tượng domain lại với nhau, phối hợp chúng và đưa chúng vào hành động, trách nhiệm được thêm vào sẽ tạo ra các phụ thuộc vào tất cả những đối tượng đó, rối rắm các khái niệm có thể được hiểu độc lập.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes services masquerade as model objects, appearing as objects with no meaning beyond doing some operation. These "doers" end up with names ending in "Manager" and the like. They have no state of their own nor any meaning in the domain beyond the operation they host. Still, at least this solution gives these distinct behaviors a home without messing up a real model object.

</template>
<template #vi>

Đôi khi service giả dạng thành đối tượng model, xuất hiện như các đối tượng không có ý nghĩa gì ngoài việc thực hiện một thao tác nào đó. Những "người làm" này kết thúc với các tên kết thúc bằng "Manager" và tương tự. Chúng không có trạng thái riêng cũng không có bất kỳ ý nghĩa nào trong domain ngoài thao tác chúng lưu trữ. Tuy nhiên, ít nhất giải pháp này tạo ra một nơi để chứa những hành vi riêng biệt này mà không làm rối đối tượng model thực sự.

</template>
</Parallel>

<Parallel>
<template #en>

Some concepts from the domain aren't natural to model as objects. Forcing the required domain functionality to be the responsibility of an ENTITY or VALUE either distorts the definition of a model-based object or adds meaningless artificial objects.

</template>
<template #vi>

Một số khái niệm từ domain không tự nhiên để mô hình hóa như các đối tượng. Buộc chức năng domain cần thiết phải là trách nhiệm của một ENTITY hoặc VALUE hoặc làm méo mó định nghĩa của một đối tượng dựa trên model hoặc thêm các đối tượng nhân tạo vô nghĩa.

</template>
</Parallel>

<Parallel>
<template #en>

A SERVICE is an operation offered as an interface that stands alone in the model, without encapsulating state, as ENTITIES and VALUE OBJECTS do. SERVICES are a common pattern in technical frameworks, but they can also apply in the domain layer.

</template>
<template #vi>

SERVICE là một thao tác được cung cấp như giao diện đứng độc lập trong model, không đóng gói trạng thái, như ENTITY và VALUE OBJECT làm. SERVICE là pattern phổ biến trong các khung kỹ thuật, nhưng chúng cũng có thể áp dụng trong tầng miền.

</template>
</Parallel>

<Parallel>
<template #en>

The name service emphasizes the relationship with other objects. Unlike ENTITIES and VALUE OBJECTS, it is defined purely in terms of what it can do for a client. A SERVICE tends to be named for an activity, rather than an entity-a verb rather than a noun. A SERVICE can still have an abstract, intentional definition; it just has a different flavor than the definition of an object. A SERVICE should still have a defined responsibility, and that responsibility and the interface fulfilling it should be defined as part of the domain model. Operation names should come from the UBIQUITOUS LANGUAGE or be introduced into it. Parameters and results should be domain objects.

</template>
<template #vi>

Tên service nhấn mạnh mối quan hệ với các đối tượng khác. Không giống ENTITY và VALUE OBJECT, nó được định nghĩa thuần túy về những gì nó có thể làm cho một client. SERVICE có xu hướng được đặt tên cho một hoạt động, hơn là một thực thể — một động từ hơn là một danh từ. SERVICE vẫn có thể có một định nghĩa trừu tượng, có chủ đích; nó chỉ có một hương vị khác so với định nghĩa của một đối tượng. SERVICE vẫn nên có trách nhiệm được xác định, và trách nhiệm đó cùng giao diện thực hiện nó nên được xác định là một phần của domain model. Tên thao tác nên đến từ ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE) hoặc được giới thiệu vào đó. Tham số và kết quả nên là các đối tượng domain.

</template>
</Parallel>

<Parallel>
<template #en>

SERVICES should be used judiciously and not allowed to strip the ENTITIES and VALUE OBJECTS of all their behavior. But when an operation is actually an important domain concept, a SERVICE forms a natural part of a MODEL-DRIVEN DESIGN. Declared in the model as a SERVICE, rather than as a phony object that doesn't actually represent anything, the standalone operation will not mislead anyone.

</template>
<template #vi>

SERVICE nên được sử dụng một cách thận trọng và không được phép tước bỏ ENTITY và VALUE OBJECT khỏi tất cả hành vi của chúng. Nhưng khi một thao tác thực sự là một khái niệm domain quan trọng, SERVICE tạo thành một phần tự nhiên của thiết kế hướng mô hình (model-driven design). Được khai báo trong model là SERVICE, thay vì là một đối tượng giả không thực sự đại diện cho bất cứ điều gì, thao tác độc lập sẽ không gây hiểu lầm cho bất kỳ ai.

</template>
</Parallel>

<Parallel>
<template #en>

A good SERVICE has three characteristics.

</template>
<template #vi>

Một SERVICE tốt có ba đặc điểm.

</template>
</Parallel>

<Parallel>
<template #en>

1. The operation relates to a domain concept that is not a natural part of an ENTITY or VALUE OBJECT.
2. The interface is defined in terms of other elements of the domain model.
3. The operation is stateless.

</template>
<template #vi>

1. Thao tác liên quan đến một khái niệm domain không phải là một phần tự nhiên của một ENTITY hay VALUE OBJECT.
2. Giao diện được định nghĩa theo các phần tử khác của domain model.
3. Thao tác là phi trạng thái (stateless).

</template>
</Parallel>

<Parallel>
<template #en>

Statelessness here means that any client can use any instance of a particular SERVICE without regard to the instance's individual history. The execution of a SERVICE will use information that is accessible globally, and may even change that global information (that is, it may have side effects). But the SERVICE does not hold state of its own that affects its own behavior, as most domain objects do.

</template>
<template #vi>

Phi trạng thái ở đây có nghĩa là bất kỳ client nào cũng có thể sử dụng bất kỳ thể hiện nào của một SERVICE cụ thể mà không cần quan tâm đến lịch sử cá nhân của thể hiện đó. Việc thực thi một SERVICE sẽ sử dụng thông tin có thể truy cập toàn cục, và thậm chí có thể thay đổi thông tin toàn cục đó (nghĩa là, nó có thể có tác dụng phụ). Nhưng SERVICE không giữ trạng thái riêng ảnh hưởng đến hành vi của chính nó, như hầu hết các đối tượng domain làm.

</template>
</Parallel>

<Parallel>
<template #en>

When a significant process or transformation in the domain is not a natural responsibility of an ENTITY or VALUE OBJECT, add an operation to the model as a standalone interface declared as a SERVICE. Define the interface in terms of the language of the model and make sure the operation name is part of the UBIQUITOUS LANGUAGE. Make the SERVICE stateless.

</template>
<template #vi>

Khi một quá trình hay biến đổi quan trọng trong domain không phải là trách nhiệm tự nhiên của một ENTITY hay VALUE OBJECT, hãy thêm một thao tác vào model như một giao diện độc lập được khai báo là SERVICE. Định nghĩa giao diện theo ngôn ngữ của model và đảm bảo tên thao tác là một phần của ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE). Làm cho SERVICE là phi trạng thái.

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

<BiHeading anchor="services-s1" en="SERVICES and the Isolated Domain Layer" vi="SERVICE và tầng miền được cô lập" />

<Parallel>
<template #en>

This pattern is focused on those SERVICES that have an important meaning in the domain in their own right, but of course SERVICES are not used only in the domain layer. It takes care to distinguish SERVICES that belong to the domain layer from those of other layers, and to factor responsibilities to keep that distinction sharp.

</template>
<template #vi>

Pattern này tập trung vào những SERVICE có ý nghĩa quan trọng trong domain theo đúng nghĩa của chúng, nhưng tất nhiên SERVICE không chỉ được sử dụng trong tầng miền. Cần cẩn thận để phân biệt các SERVICE thuộc tầng miền với các SERVICE của các tầng khác, và phân chia trách nhiệm để giữ sự phân biệt đó rõ ràng.

</template>
</Parallel>

<Parallel>
<template #en>

Most SERVICES discussed in the literature are purely technical and belong in the infrastructure layer. Domain and application SERVICES collaborate with these infrastructure SERVICES. For example, a bank might have an application that sends an e-mail to a customer when an account balance falls below a specific threshold. The interface that encapsulates the e-mail system, and perhaps alternate means of notification, is a SERVICE in the infrastructure layer.

</template>
<template #vi>

Hầu hết SERVICE được thảo luận trong tài liệu thuần kỹ thuật và thuộc tầng hạ tầng. Domain và application SERVICE cộng tác với các infrastructure SERVICE này. Ví dụ, một ngân hàng có thể có ứng dụng gửi email cho khách hàng khi số dư tài khoản giảm xuống dưới một ngưỡng cụ thể. Giao diện đóng gói hệ thống email, và có lẽ các phương tiện thông báo thay thế, là một SERVICE trong tầng hạ tầng.

</template>
</Parallel>

<Parallel>
<template #en>

It can be harder to distinguish application SERVICES from domain SERVICES. The application layer is responsible for ordering the notification. The domain layer is responsible for determining if a threshold was met-though this task probably does not call for a SERVICE, because it would fit the responsibility of an "account" object. That banking application could be responsible for funds transfers. If a SERVICE were devised to make appropriate debits and credits for a funds transfer, that capability would belong in the domain layer. Funds transfer has a meaning in the banking domain language, and it involves fundamental business logic. Technical SERVICES should lack any business meaning at all.

</template>
<template #vi>

Có thể khó hơn để phân biệt application SERVICE với domain SERVICE. Tầng ứng dụng chịu trách nhiệm sắp xếp việc thông báo. Tầng miền chịu trách nhiệm xác định xem ngưỡng có được đáp ứng hay không — mặc dù nhiệm vụ này có lẽ không cần đến SERVICE, vì nó sẽ phù hợp với trách nhiệm của đối tượng "tài khoản". Ứng dụng ngân hàng đó có thể chịu trách nhiệm chuyển tiền. Nếu một SERVICE được thiết kế để thực hiện các khoản ghi nợ và ghi có thích hợp cho việc chuyển tiền, thì khả năng đó sẽ thuộc tầng miền. Chuyển tiền có ý nghĩa trong ngôn ngữ domain ngân hàng, và nó liên quan đến logic nghiệp vụ cơ bản. Technical SERVICE hoàn toàn không nên có bất kỳ ý nghĩa nghiệp vụ nào.

</template>
</Parallel>

<Parallel>
<template #en>

Many domain or application SERVICES are built on top of the populations of ENTITIES and VALUES, behaving like scripts that organize the potential of the domain to actually get something done.

</template>
<template #vi>

Nhiều domain hay application SERVICE được xây dựng trên các tập hợp ENTITY và VALUE, hoạt động như các script tổ chức tiềm năng của domain để thực sự hoàn thành được gì đó.

</template>
</Parallel>

<Parallel>
<template #en>

ENTITIES and VALUE OBJECTS are often too fine-grained to provide a convenient access to the capabilities of the domain layer. Here we encounter a very fine line between the domain layer and the application layer. For example, if the banking application can convert and export our transactions into a spreadsheet file for us to analyze, that export is an application SERVICE. There is no meaning of "file formats" in the domain of banking, and there are no business rules involved.

</template>
<template #vi>

ENTITY và VALUE OBJECT thường quá chi tiết để cung cấp truy cập tiện lợi vào khả năng của tầng miền. Ở đây chúng ta gặp một ranh giới rất mỏng giữa tầng miền và tầng ứng dụng. Ví dụ, nếu ứng dụng ngân hàng có thể chuyển đổi và xuất giao dịch của chúng ta sang tệp bảng tính để phân tích, đó là application SERVICE. Không có ý nghĩa nào của "định dạng tệp" trong domain ngân hàng, và không có quy tắc nghiệp vụ nào liên quan.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, a feature that can transfer funds from one account to another is a domain SERVICE because it embeds significant business rules (crediting and debiting the appropriate accounts, for example) and because a "funds transfer" is a meaningful banking term. In this case, the SERVICE does not do much on its own; it would ask the two Account objects to do most of the work. But to put the "transfer" operation on the Account object would be awkward, because the operation involves two accounts and some global rules.

</template>
<template #vi>

Mặt khác, một tính năng có thể chuyển tiền từ một tài khoản sang tài khoản khác là domain SERVICE vì nó nhúng các quy tắc nghiệp vụ quan trọng (ghi có và ghi nợ vào các tài khoản thích hợp, ví dụ) và vì "chuyển tiền" là thuật ngữ ngân hàng có ý nghĩa. Trong trường hợp này, SERVICE không làm nhiều một mình; nó sẽ yêu cầu hai đối tượng Account thực hiện phần lớn công việc. Nhưng đặt thao tác "chuyển" vào đối tượng Account sẽ khó xử, vì thao tác liên quan đến hai tài khoản và một số quy tắc toàn cục.

</template>
</Parallel>

<Parallel>
<template #en>

We might like to create a Funds Transfer object to represent the two entries plus the rules and history around the transfer. But we are still left with calls to SERVICES in the interbank networks. What's more, in most development systems, it is awkward to make a direct interface between a domain object and external resources. We can dress up such external SERVICES with a FACADE that takes inputs in terms of the model, perhaps returning a Funds Transfer object as its result. But whatever intermediaries we might have, and even though they don't belong to us, those SERVICES are carrying out the domain responsibility of funds transfer.

</template>
<template #vi>

Chúng ta có thể muốn tạo một đối tượng Funds Transfer để biểu diễn hai bút toán cộng với các quy tắc và lịch sử xung quanh việc chuyển khoản. Nhưng chúng ta vẫn còn lại với các cuộc gọi đến SERVICE trong các mạng liên ngân hàng. Hơn nữa, trong hầu hết các hệ thống phát triển, thật khó xử khi tạo giao diện trực tiếp giữa đối tượng domain và tài nguyên bên ngoài. Chúng ta có thể bọc những external SERVICE như vậy bằng một FACADE nhận đầu vào theo model, có thể trả về đối tượng Funds Transfer là kết quả của nó. Nhưng dù các trung gian chúng ta có là gì, và mặc dù chúng không thuộc về chúng ta, những SERVICE đó đang thực hiện trách nhiệm domain của việc chuyển tiền.

</template>
</Parallel>

<BiHeading anchor="services-s2" en="Partitioning Services into Layers" vi="Phân chia Service theo các tầng" />

<Parallel>
<template #en>

| Application    | Funds Transfer App Service ·Digests input (such as an XML request). · Sends message to domain service for fulfillment. · Listens for confirmation. ·Decides to send notification using infrastructure service.   |
|----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Domain         | Funds Transfer Domain Service · Interacts with necessary Account and Ledger objects, making appropriate debits and credits. · Supplies confirmation of result (transfer allowed or not, and so on).              |
| Infrastructure | Send Notification Service · Sends e-mails, letters, and other communications as directed by the application.                                                                                                     |

</template>
<template #vi>

| Tầng           | Service                                                                                                                                                                                                              |
|----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Ứng dụng       | Funds Transfer App Service: · Phân tích đầu vào (ví dụ: yêu cầu XML). · Gửi thông điệp đến domain service để thực hiện. · Lắng nghe xác nhận. · Quyết định gửi thông báo bằng infrastructure service.             |
| Miền           | Funds Transfer Domain Service: · Tương tác với các đối tượng Account và Ledger cần thiết, thực hiện ghi nợ và ghi có thích hợp. · Cung cấp xác nhận kết quả (chuyển tiền được phép hay không, v.v.).               |
| Hạ tầng        | Send Notification Service: · Gửi email, thư và các thông tin liên lạc khác theo chỉ đạo của ứng dụng.                                                                                                              |

</template>
</Parallel>

<BiHeading anchor="services-s3" en="Granularity" vi="Độ chi tiết" />

<Parallel>
<template #en>

Although this pattern discussion has emphasized the expressiveness of modeling a concept as a SERVICE, the pattern is also valuable as a means of controlling granularity in the interfaces of the domain layer, as well as decoupling clients from the ENTITIES and VALUE OBJECTS.

</template>
<template #vi>

Mặc dù cuộc thảo luận pattern này đã nhấn mạnh tính biểu đạt của việc mô hình hóa một khái niệm như SERVICE, pattern cũng có giá trị như một phương tiện kiểm soát độ chi tiết trong các giao diện của tầng miền, cũng như tách rời client khỏi các ENTITY và VALUE OBJECT.

</template>
</Parallel>

<Parallel>
<template #en>

Medium-grained, stateless SERVICES can be easier to reuse in large systems because they encapsulate significant functionality behind a simple interface. Also, fine-grained objects can lead to inefficient messaging in a distributed system.

</template>
<template #vi>

Các SERVICE có độ chi tiết vừa phải, phi trạng thái có thể dễ tái sử dụng hơn trong các hệ thống lớn vì chúng đóng gói chức năng đáng kể sau một giao diện đơn giản. Ngoài ra, các đối tượng chi tiết có thể dẫn đến truyền thông điệp không hiệu quả trong hệ thống phân tán.

</template>
</Parallel>

<Parallel>
<template #en>

As previously discussed, fine-grained domain objects can contribute to knowledge leaks from the domain into the application layer, where the domain object's behavior is coordinated. The complexity of a highly detailed interaction ends up being handled in the application layer, allowing domain knowledge to creep into the application or user interface code, where it is lost from the domain layer. The judicious introduction of domain services can help maintain the bright line between layers.

</template>
<template #vi>

Như đã thảo luận trước đó, các đối tượng domain chi tiết có thể góp phần vào việc rò rỉ tri thức từ domain vào tầng ứng dụng, nơi hành vi của đối tượng domain được phối hợp. Sự phức tạp của một tương tác chi tiết cao kết thúc được xử lý trong tầng ứng dụng, cho phép tri thức domain lẻn vào mã ứng dụng hoặc giao diện người dùng, nơi nó bị mất từ tầng miền. Việc giới thiệu domain service một cách thận trọng có thể giúp duy trì ranh giới rõ ràng giữa các tầng.

</template>
</Parallel>

<Parallel>
<template #en>

This pattern favors interface simplicity over client control and versatility. It provides a medium grain of functionality very useful in packaging components of large or distributed systems. And sometimes a SERVICE is the most natural way to express a domain concept.

</template>
<template #vi>

Pattern này ưu tiên sự đơn giản của giao diện hơn là kiểm soát client và tính đa dạng. Nó cung cấp một độ chi tiết vừa phải về chức năng rất hữu ích trong việc đóng gói các thành phần của các hệ thống lớn hoặc phân tán. Và đôi khi SERVICE là cách tự nhiên nhất để biểu đạt một khái niệm domain.

</template>
</Parallel>

<BiHeading anchor="services-s4" en="Access to SERVICES" vi="Truy cập SERVICE" />

<Parallel>
<template #en>

Distributed system architectures, such as J2EE and CORBA, provide special publishing mechanisms for SERVICES, with conventions for their use, and they add distribution and access capabilities. But such frameworks are not always in use on a project, and even when they are, they are likely to be overkill when the motivation is just a logical separation of concerns.

</template>
<template #vi>

Các kiến trúc hệ thống phân tán, như J2EE và CORBA, cung cấp các cơ chế xuất bản đặc biệt cho SERVICE, với các quy ước sử dụng chúng, và chúng thêm khả năng phân phối và truy cập. Nhưng các framework như vậy không phải lúc nào cũng được sử dụng trong một dự án, và ngay cả khi có, chúng có thể là quá mức cần thiết khi động cơ chỉ là tách biệt logic các mối quan tâm.

</template>
</Parallel>

<Parallel>
<template #en>

The means of providing access to a SERVICE is not as important as the design decision to carve off specific responsibilities. A "doer" object may be satisfactory as an implementation of a SERVICE's interface. A simple SINGLETON (Gamma et al. 1995) can be written easily to provide access. Coding conventions can make it clear that these objects are just delivery mechanisms for SERVICE interfaces, and not meaningful domain objects. Elaborate architectures should be used only when there is a real need to distribute the system or otherwise draw on the framework's capabilities.

</template>
<template #vi>

Phương tiện cung cấp truy cập vào SERVICE không quan trọng bằng quyết định thiết kế để tách ra các trách nhiệm cụ thể. Một đối tượng "người làm" có thể đủ tốt như là cài đặt của giao diện SERVICE. Một SINGLETON đơn giản (Gamma et al. 1995) có thể được viết dễ dàng để cung cấp truy cập. Các quy ước mã hóa có thể làm rõ rằng các đối tượng này chỉ là cơ chế phân phối cho các giao diện SERVICE, và không phải là các đối tượng domain có ý nghĩa. Các kiến trúc phức tạp chỉ nên được sử dụng khi thực sự cần phân tán hệ thống hoặc tận dụng khả năng của framework.

</template>
</Parallel>
