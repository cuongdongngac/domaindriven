---
title: "ANTICORRUPTION LAYER"
description: "Anticorruption Layer — lớp chống ăn mòn"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Conformist — lấy theo mô hình khác</span><span class=\"nav-en\">CONFORMIST</span></span>"
  link: "/ch14/conformist"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Separate Ways — chia ngã</span><span class=\"nav-en\">SEPARATE WAYS</span></span>"
  link: "/ch14/separate-ways"
---

<BiHeading anchor="anticorruption-layer" en="ANTICORRUPTION LAYER" vi="Anticorruption Layer — lớp chống ăn mòn" />

<img class="fig-inline" src="/figs/ch14/misc-071.png" alt="illustration" />

<Parallel>
<template #en>

New systems almost always have to be integrated with legacy or other systems, which have their own models. Translation layers can be simple, even elegant, when bridging well-designed BOUNDED CONTEXTS with cooperative teams. But when the other side of the boundary starts to leak through, the translation layer may take on a more defensive tone.

</template>
<template #vi>

Các hệ thống mới hầu như luôn phải được tích hợp với các hệ thống kế thừa hoặc các hệ thống khác, có các model riêng của chúng. Các lớp dịch thuật có thể đơn giản, thậm chí tinh tế, khi kết nối các BOUNDED CONTEXT được thiết kế tốt với các nhóm hợp tác. Nhưng khi phía bên kia của ranh giới bắt đầu rò rỉ qua, lớp dịch thuật có thể mang âm hưởng phòng thủ hơn.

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

When a new system is being built that must have a large interface with another, the difficulty of relating the two models can eventually overwhelm the intent of the new model altogether, causing it to be modified to resemble the other system's model, in an ad hoc fashion. The models of legacy systems are usually weak, and even the exception that is well developed may not fit the needs of the current project. Yet there may be a lot of value in the integration, and sometimes it is an absolute requirement.

</template>
<template #vi>

Khi một hệ thống mới đang được xây dựng phải có giao diện lớn với hệ thống khác, khó khăn trong việc liên kết hai model cuối cùng có thể áp đảo ý định của model mới hoàn toàn, khiến nó bị sửa đổi để giống model của hệ thống kia, theo cách tùy tiện. Các model của hệ thống kế thừa thường yếu, và ngay cả những ngoại lệ được phát triển tốt cũng có thể không phù hợp với nhu cầu của dự án hiện tại. Tuy nhiên có thể có rất nhiều giá trị trong việc tích hợp, và đôi khi đó là yêu cầu tuyệt đối.

</template>
</Parallel>

<Parallel>
<template #en>

The answer is not to avoid all integration with other systems. I've been on projects where people enthusiastically set out to replace all the legacy, but this is just too much to take on at once. Besides, integrating with existing systems is a valuable form of reuse. On a large project, one subsystem will often have to interface with several other, independently developed subsystems. These will reflect the problem domain differently. When systems based on different models are combined, the need for the new system to adapt to the semantics of the other system can lead to a corruption of the new system's own model. Even when the other system is well designed, it is not based on the same model as the client. And often the other system is not well designed.

</template>
<template #vi>

Câu trả lời không phải là tránh tất cả tích hợp với các hệ thống khác. Tôi đã có mặt trên các dự án nơi mọi người nhiệt tình bắt đầu thay thế tất cả hệ thống kế thừa, nhưng đây chỉ là quá nhiều để thực hiện cùng một lúc. Ngoài ra, việc tích hợp với các hệ thống hiện có là một dạng tái sử dụng có giá trị. Trong một dự án lớn, một hệ thống con thường phải giao diện với một số hệ thống con khác được phát triển độc lập. Chúng sẽ phản ánh miền vấn đề theo những cách khác nhau. Khi các hệ thống dựa trên các model khác nhau được kết hợp, nhu cầu hệ thống mới phải thích ứng với ngữ nghĩa của hệ thống kia có thể dẫn đến sự tham nhũng của model riêng của hệ thống mới. Ngay cả khi hệ thống kia được thiết kế tốt, nó không dựa trên cùng model với client. Và thường hệ thống kia không được thiết kế tốt.

</template>
</Parallel>

<Parallel>
<template #en>

There are many hurdles in interfacing with an external system. For example, the infrastructure layer must provide the means to communicate with another system that might be on a different platform or use different protocols. The data types of the other system must be translated into those of your system. But often overlooked is the certainty that the other system does not use the same conceptual domain model.

</template>
<template #vi>

Có nhiều rào cản trong việc giao diện với một hệ thống bên ngoài. Ví dụ, lớp hạ tầng phải cung cấp phương tiện giao tiếp với một hệ thống khác có thể trên một nền tảng khác hoặc sử dụng các giao thức khác nhau. Các kiểu dữ liệu của hệ thống kia phải được dịch sang các kiểu dữ liệu của hệ thống của bạn. Nhưng thường bị bỏ qua là sự chắc chắn rằng hệ thống kia không sử dụng cùng domain model khái niệm.

</template>
</Parallel>

<Parallel>
<template #en>

It seems clear enough that errors will result if you take some data from one system and misinterpret it in another. You may even corrupt the database. But even so, this problem tends to sneak up on us because we think that what we are transporting between systems is primitive data, whose meaning is unambiguous and must be the same on both sides. This assumption is usually wrong. Subtle yet important differences in meaning arise from the way the data are associated in each system. And even if primitive data elements do have exactly the same meaning, it is usually a mistake to make the interface to the other system operate at such a low level. A low-level interface takes away the power of the other system's model to explain the data and constrain its values and relationships, while saddling the new system with the burden of interpreting primitive data that is not in terms of its own model.

</template>
<template #vi>

Có vẻ rõ ràng rằng lỗi sẽ xảy ra nếu bạn lấy một số dữ liệu từ hệ thống này và diễn giải sai trong hệ thống khác. Bạn thậm chí có thể làm hỏng cơ sở dữ liệu. Nhưng ngay cả vậy, vấn đề này có xu hướng lén lút tiếp cận chúng ta vì chúng ta nghĩ rằng những gì chúng ta đang vận chuyển giữa các hệ thống là dữ liệu nguyên thủy, có nghĩa không rõ ràng và phải giống nhau ở cả hai phía. Giả định này thường sai. Sự khác biệt tinh tế nhưng quan trọng về ý nghĩa phát sinh từ cách các dữ liệu được liên kết trong mỗi hệ thống. Và ngay cả khi các phần tử dữ liệu nguyên thủy có chính xác cùng nghĩa, thường là sai lầm khi làm cho giao diện với hệ thống kia hoạt động ở mức độ thấp như vậy. Một giao diện cấp thấp lấy đi sức mạnh của model hệ thống kia để giải thích dữ liệu và ràng buộc các giá trị và mối quan hệ của nó, trong khi gánh hệ thống mới với gánh nặng diễn giải dữ liệu nguyên thủy không theo model riêng của nó.

</template>
</Parallel>

<Parallel>
<template #en>

We need to provide a translation between the parts that adhere to different models, so that the models are not corrupted with undigested elements of foreign models.

</template>
<template #vi>

Chúng ta cần cung cấp một bản dịch giữa các phần tuân thủ các model khác nhau, để các model không bị làm ô nhiễm với các phần tử chưa được tiêu hóa của các model ngoại lai.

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

Create an isolating layer to provide clients with functionality in terms of their own domain model. The layer talks to the other system through its existing interface, requiring little or no modification to the other system. Internally, the layer translates in both directions as necessary between the two models.

</template>
<template #vi>

Tạo một lớp cách ly để cung cấp cho client chức năng theo domain model riêng của họ. Lớp này giao tiếp với hệ thống kia qua giao diện hiện có của nó, yêu cầu ít hoặc không cần sửa đổi hệ thống kia. Nội bộ, lớp dịch thuật theo cả hai hướng khi cần thiết giữa hai model.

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

This discussion of a mechanism to link two systems might bring to mind issues of transporting the data from one program to another or from one server to another. I'll discuss the incorporation of the technical communications mechanism shortly. But such details shouldn't be confused with an ANTICORRUPTION LAYER, which is not a mechanism for sending messages to another system. Rather, it is a mechanism that translates conceptual objects and actions from one model and protocol to another.

</template>
<template #vi>

Cuộc thảo luận về một cơ chế để liên kết hai hệ thống có thể gợi lên các vấn đề về việc vận chuyển dữ liệu từ chương trình này sang chương trình khác hoặc từ máy chủ này sang máy chủ khác. Tôi sẽ thảo luận về việc kết hợp cơ chế truyền thông kỹ thuật ngay sau đây. Nhưng những chi tiết như vậy không nên bị nhầm lẫn với ANTICORRUPTION LAYER, không phải là cơ chế để gửi thông điệp đến một hệ thống khác. Thay vào đó, nó là một cơ chế dịch thuật các đối tượng và hành động khái niệm từ một model và giao thức sang một model và giao thức khác.

</template>
</Parallel>

<Parallel>
<template #en>

An ANTICORRUPTION LAYER can become a complex piece of software in its own right. Next I'll outline some of the design considerations for creating one.

</template>
<template #vi>

Một ANTICORRUPTION LAYER có thể tự trở thành một phần mềm phức tạp. Tiếp theo tôi sẽ phác thảo một số cân nhắc thiết kế cho việc tạo ra một cái.

</template>
</Parallel>

<BiHeading anchor="anticorruption-layer-s1" en="Designing the Interface of the ANTICORRUPTION LAYER" vi="Thiết kế giao diện của ANTICORRUPTION LAYER" />

<Parallel>
<template #en>

The public interface of the ANTICORRUPTION LAYER usually appears as a set of SERVICES, although occasionally it can take the form of an ENTITY. Building a whole new layer responsible for the translation between the semantics of the two systems gives us an opportunity to reabstract the other system's behavior and offer its services and information to our system consistently with our model. It may not even make sense, in our model, to represent the external system as a single component. It may be best to use multiple SERVICES (or occasionally ENTITIES), each of which has a coherent responsibility in terms of our model.

</template>
<template #vi>

Giao diện công khai của ANTICORRUPTION LAYER thường xuất hiện như một tập hợp SERVICE, mặc dù đôi khi nó có thể có dạng một ENTITY. Việc xây dựng một lớp hoàn toàn mới chịu trách nhiệm dịch thuật giữa ngữ nghĩa của hai hệ thống cho chúng ta cơ hội để trừu tượng hóa lại hành vi của hệ thống kia và cung cấp các dịch vụ và thông tin của nó cho hệ thống của chúng ta một cách nhất quán với model của chúng ta. Thậm chí có thể không có ý nghĩa, trong model của chúng ta, để biểu diễn hệ thống bên ngoài như một component đơn. Có thể tốt hơn khi sử dụng nhiều SERVICE (hoặc đôi khi ENTITY), mỗi cái có trách nhiệm gắn kết theo model của chúng ta.

</template>
</Parallel>

<BiHeading anchor="anticorruption-layer-s2" en="Implementing the ANTICORRUPTION LAYER" vi="Triển khai ANTICORRUPTION LAYER" />

<Parallel>
<template #en>

One way of organizing the design of the ANTICORRUPTION LAYER is as a combination of FACADES, ADAPTERS (both from Gamma et al. 1995), and translators, along with the communication and transport mechanisms usually needed to talk between systems.

</template>
<template #vi>

Một cách tổ chức thiết kế của ANTICORRUPTION LAYER là như sự kết hợp của FACADE, ADAPTER (cả hai từ Gamma và cộng sự 1995), và các bộ dịch, cùng với các cơ chế truyền thông và vận chuyển thường cần thiết để giao tiếp giữa các hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

We often have to integrate with systems that have large, complicated, messy interfaces. This is an implementation issue, not an issue of conceptual model differences that motivated the use of ANTICORRUPTION LAYERS, but it is a problem you'll encounter trying to create them. Translating from one model to another (especially if one model is fuzzy) is a hard enough job without simultaneously dealing with a subsystem interface that is hard to talk to. Fortunately, that is what FACADES are for.

</template>
<template #vi>

Chúng ta thường phải tích hợp với các hệ thống có giao diện lớn, phức tạp, lộn xộn. Đây là vấn đề triển khai, không phải vấn đề khác biệt model khái niệm thúc đẩy việc sử dụng ANTICORRUPTION LAYER, nhưng đó là vấn đề bạn sẽ gặp phải khi cố gắng tạo ra chúng. Dịch thuật từ model này sang model khác (đặc biệt nếu một model mờ nhạt) đã là một công việc đủ khó mà không phải đồng thời giải quyết giao diện hệ thống con khó nói chuyện. May mắn thay, đó là mục đích của FACADE.

</template>
</Parallel>

<Parallel>
<template #en>

A FACADE is an alternative interface for a subsystem that simplifies access for the client and makes the subsystem easier to use. Because we know exactly what functionality of the other system we want to use, we can create a FACADE that facilitates and streamlines access to those features and hides the rest. The FACADE does not change the model of the underlying system. It should be written strictly in accordance with the other system's model. Otherwise, you will at best diffuse responsibility for translation into multiple objects and overload the FACADE and at worst end up creating yet another model, one that doesn't belong to the other system or your own BOUNDED CONTEXT. The FACADE belongs in the BOUNDED CONTEXT of the other system. It just presents a friendlier face specialized for your needs.

</template>
<template #vi>

FACADE là giao diện thay thế cho một hệ thống con giúp đơn giản hóa quyền truy cập cho client và làm cho hệ thống con dễ sử dụng hơn. Vì chúng ta biết chính xác chức năng nào của hệ thống kia chúng ta muốn sử dụng, chúng ta có thể tạo ra FACADE giúp dễ dàng và đơn giản hóa quyền truy cập vào các tính năng đó và ẩn phần còn lại. FACADE không thay đổi model của hệ thống cơ bản. Nó nên được viết hoàn toàn theo model của hệ thống kia. Nếu không, bạn sẽ tốt nhất là khuếch tán trách nhiệm dịch thuật vào nhiều đối tượng và quá tải FACADE, và tệ nhất là cuối cùng tạo ra một model khác, một model không thuộc về hệ thống kia hoặc BOUNDED CONTEXT riêng của bạn. FACADE thuộc về BOUNDED CONTEXT của hệ thống kia. Nó chỉ trình bày một khuôn mặt thân thiện hơn được chuyên biệt hóa cho nhu cầu của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

An ADAPTER is a wrapper that allows a client to use a different protocol than that understood by the implementer of the behavior. When a client sends a message to an ADAPTER, it is converted to a semantically equivalent message and sent on to the "adaptee." The response is converted and passed back. I'm using the term adapter a little loosely, because the emphasis in Gamma et al. 1995 is on making a wrapped object conform to a standard interface that clients expect, whereas we get to choose the adapted interface, and the adaptee is probably not even an object. Our emphasis is on translation between two models, but I think this is consistent with the intent of ADAPTER.

</template>
<template #vi>

ADAPTER là bộ bọc cho phép client sử dụng giao thức khác với giao thức được hiểu bởi người triển khai hành vi. Khi client gửi thông điệp đến ADAPTER, nó được chuyển đổi thành thông điệp tương đương về ngữ nghĩa và gửi đến "adaptee". Phản hồi được chuyển đổi và truyền lại. Tôi đang sử dụng thuật ngữ adapter một cách lỏng lẻo một chút, vì trọng tâm trong Gamma và cộng sự 1995 là làm cho một đối tượng được bọc phù hợp với giao diện tiêu chuẩn mà client mong đợi, trong khi chúng ta được chọn giao diện được điều chỉnh, và adaptee có lẽ không phải là đối tượng. Trọng tâm của chúng ta là dịch thuật giữa hai model, nhưng tôi nghĩ điều này nhất quán với ý định của ADAPTER.

</template>
</Parallel>

<Parallel>
<template #en>

For each SERVICE we define, we need an ADAPTER that supports the SERVICE'S interface and knows how to make equivalent requests of the other system or its FACADE.

</template>
<template #vi>

Đối với mỗi SERVICE chúng ta định nghĩa, chúng ta cần một ADAPTER hỗ trợ giao diện của SERVICE và biết cách thực hiện các yêu cầu tương đương với hệ thống kia hoặc FACADE của nó.

</template>
</Parallel>

<Parallel>
<template #en>

The remaining element is the translator. The ADAPTER'S job is to know how to make a request. The actual conversion of conceptual objects or data is a distinct, complex task that can be placed in its own object, making them both much easier to understand. A translator can be a lightweight object that is instantiated when needed. It needs no state and does not need to be distributed, because it belongs with the ADAPTER(S) it serves.

</template>
<template #vi>

Phần tử còn lại là bộ dịch. Công việc của ADAPTER là biết cách thực hiện một yêu cầu. Việc chuyển đổi thực tế các đối tượng khái niệm hoặc dữ liệu là một nhiệm vụ riêng biệt, phức tạp có thể được đặt trong đối tượng riêng của nó, làm cho cả hai dễ hiểu hơn nhiều. Một bộ dịch có thể là một đối tượng nhẹ được khởi tạo khi cần. Nó không cần trạng thái và không cần được phân phối, vì nó thuộc về ADAPTER mà nó phục vụ.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="14.8">Figure 14.8</FigRef> The structure of an ANTICORRUPTION LAYER

</template>
<template #vi>

Hình 14.8 — Cấu trúc của một ANTICORRUPTION LAYER

</template>
</Parallel>

<figure id="fig-14-8" data-figs="14.8">
  <img src="/figs/ch14/fig-14-8.png" alt="Fig. 14.8" />
  <figcaption><strong>Fig. 14.8</strong> The structure of an ANTICORRUPTION LAYER<br><strong>Hình 14.8</strong> Cấu trúc của một ANTICORRUPTION LAYER</figcaption>
</figure>

<Parallel>
<template #en>

Those are the basic elements I use to create an ANTICORRUPTION LAYER. There are a few other considerations.

</template>
<template #vi>

Đây là các phần tử cơ bản tôi sử dụng để tạo ANTICORRUPTION LAYER. Có một số cân nhắc khác.

</template>
</Parallel>

<Parallel>
<template #en>

- Typically, the system under design (your subsystem) will be initiating action, as implied by <FigRef figs="14.8">Figure 14.8</FigRef>. There are cases, however, when the other subsystem may need to request something of your subsystem or notify it of some event. An ANTICORRUPTION LAYER can be bidirectional, defining SERVICES on both interfaces with their own ADAPTERS, potentially using the same translators with symmetrical translations. Although implementing the ANTICORRUPTION LAYER doesn't usually require any change to the other subsystem, it might be necessary in order to make the other system call on SERVICES of the ANTICORRUPTION LAYER.
- You'll usually need some communications mechanism to connect the two subsystems, and they could well be on separate servers. In this case, you have to decide where to place these communication links. If you have no access to the other subsystem, you may have to put the links between the FACADE and the other subsystem. However, if the FACADE can be integrated directly with the other subsystem, then a good option is to put the communication link between the ADAPTER and FACADE, because the protocol of the FACADE is presumably simpler than what it covers. There also will be cases where the entire ANTICORRUPTION LAYER can live with the other subsystem, placing communication links or distribution mechanisms between your subsystem and the SERVICES that make up the ANTICORRUPTION LAYER's interface. These are implementation and deployment decisions to be made pragmatically. They have no bearing on the conceptual role of the ANTICORRUPTION LAYER.
- If you do have access to the other subsystem, you may find that a little refactoring over there can make your job easier. In particular, try to write more explicit interfaces for the functionality you'll be using, starting with automated tests, if possible.
- Where integration requirements are extensive, the cost of translation goes way up. It may be necessary to make choices in the model of the system under design that keep it closer to the external system, in order to make translation easier. Do this very care-

</template>
<template #vi>

- Thông thường, hệ thống đang được thiết kế (hệ thống con của bạn) sẽ là bên khởi tạo hành động, như được ngụ ý trong Hình 14.8. Tuy nhiên, có những trường hợp mà hệ thống con kia có thể cần yêu cầu gì đó từ hệ thống con của bạn hoặc thông báo cho nó về một sự kiện. Một ANTICORRUPTION LAYER có thể là hai chiều, định nghĩa SERVICE trên cả hai giao diện với ADAPTER riêng của chúng, có thể sử dụng cùng các bộ dịch với các bản dịch đối xứng. Mặc dù việc triển khai ANTICORRUPTION LAYER thường không yêu cầu bất kỳ thay đổi nào với hệ thống con kia, nó có thể cần thiết để làm cho hệ thống kia gọi trên SERVICE của ANTICORRUPTION LAYER.
- Bạn thường sẽ cần một cơ chế truyền thông nào đó để kết nối hai hệ thống con, và chúng có thể trên các máy chủ riêng biệt. Trong trường hợp này, bạn phải quyết định nơi đặt các liên kết truyền thông này. Nếu bạn không có quyền truy cập vào hệ thống con kia, bạn có thể phải đặt các liên kết giữa FACADE và hệ thống con kia. Tuy nhiên, nếu FACADE có thể được tích hợp trực tiếp với hệ thống con kia, thì một lựa chọn tốt là đặt liên kết truyền thông giữa ADAPTER và FACADE, vì giao thức của FACADE có lẽ đơn giản hơn những gì nó che. Cũng sẽ có những trường hợp toàn bộ ANTICORRUPTION LAYER có thể tồn tại với hệ thống con kia, đặt các liên kết truyền thông hoặc cơ chế phân phối giữa hệ thống con của bạn và SERVICE tạo nên giao diện của ANTICORRUPTION LAYER. Đây là các quyết định triển khai và triển khai cần được đưa ra thực dụng. Chúng không ảnh hưởng đến vai trò khái niệm của ANTICORRUPTION LAYER.
- Nếu bạn có quyền truy cập vào hệ thống con kia, bạn có thể thấy rằng một ít tái cấu trúc ở đó có thể làm cho công việc của bạn dễ dàng hơn. Đặc biệt, hãy cố gắng viết các giao diện rõ ràng hơn cho chức năng bạn sẽ sử dụng, bắt đầu với các bài kiểm tra tự động, nếu có thể.
- Khi các yêu cầu tích hợp rất rộng, chi phí dịch thuật tăng rất nhiều. Có thể cần phải đưa ra các lựa chọn trong model của hệ thống đang được thiết kế để giữ nó gần hơn với hệ thống bên ngoài, nhằm làm cho việc dịch thuật dễ dàng hơn. Hãy làm điều này rất cẩn

</template>
</Parallel>

<Parallel>
<template #en>

fully, without compromising the integrity of the model. It is only something to do selectively when translation difficulty gets out of hand. If this approach seems the most natural solution for much of the important part of the problem, consider making your subsystem a CONFORMIST pattern, eliminating translation.

</template>
<template #vi>

thận, không ảnh hưởng đến tính nguyên vẹn của model. Đây chỉ là điều cần làm có chọn lọc khi khó khăn dịch thuật bắt đầu mất kiểm soát. Nếu cách tiếp cận này có vẻ là giải pháp tự nhiên nhất cho phần lớn phần quan trọng của vấn đề, hãy xem xét việc làm hệ thống con của bạn trở thành mẫu CONFORMIST, loại bỏ dịch thuật.

</template>
</Parallel>

<Parallel>
<template #en>

- If the other subsystem is simple or has a clean interface, you may not need the FACADE.
- Functionality can be added to the ANTICORRUPTION LAYER if it is specific to the relationship of the two subsystems. An audit trail for use of the external system or trace logic for debugging the calls to the other interface are two useful features that come to mind.

</template>
<template #vi>

- Nếu hệ thống con kia đơn giản hoặc có giao diện sạch, bạn có thể không cần FACADE.
- Chức năng có thể được thêm vào ANTICORRUPTION LAYER nếu nó đặc thù cho mối quan hệ của hai hệ thống con. Vết kiểm toán để sử dụng hệ thống bên ngoài hoặc logic theo dõi để gỡ lỗi các cuộc gọi đến giao diện kia là hai tính năng hữu ích xuất hiện trong đầu.

</template>
</Parallel>

<Parallel>
<template #en>

Remember, an ANTICORRUPTION LAYER is a means of linking two BOUNDED CONTEXTS. Ordinarily, we are thinking of a system created by someone else; we have incomplete understanding of the system and little control over it. But that is not the only situation where you need a little padding between subsystems. There are even situations in which it makes sense to connect two subsystems of your own design with an ANTICORRUPTION LAYER, if they are based on different models. Presumably, in such a case, you will have full control over both sides and typically can use a simple translation layer. However, if two BOUNDED CONTEXTS have gone SEPARATE WAYS yet still have some need of functional integration, an ANTICORRUPTION LAYER can reduce the friction between them.

</template>
<template #vi>

Hãy nhớ rằng, ANTICORRUPTION LAYER là phương tiện liên kết hai BOUNDED CONTEXT. Thông thường, chúng ta đang nghĩ đến một hệ thống được tạo ra bởi người khác; chúng ta có sự hiểu biết không đầy đủ về hệ thống và ít kiểm soát nó. Nhưng đó không phải là tình huống duy nhất bạn cần một chút đệm giữa các hệ thống con. Thậm chí có những tình huống trong đó có ý nghĩa khi kết nối hai hệ thống con của thiết kế riêng của bạn bằng ANTICORRUPTION LAYER, nếu chúng dựa trên các model khác nhau. Có lẽ trong trường hợp như vậy, bạn sẽ có toàn quyền kiểm soát cả hai phía và thường có thể sử dụng một lớp dịch thuật đơn giản. Tuy nhiên, nếu hai BOUNDED CONTEXT đã đi theo SEPARATE WAYS nhưng vẫn có nhu cầu tích hợp chức năng nào đó, một ANTICORRUPTION LAYER có thể giảm ma sát giữa chúng.

</template>
</Parallel>

<BiHeading anchor="anticorruption-layer-s3" en="Example" vi="Ví dụ" />

<BiHeading anchor="anticorruption-layer-s4" en="The Legacy Booking Application" vi="Ứng dụng đặt chỗ kế thừa" />

<Parallel>
<template #en>

In order to have a small, quick first release, we will write a minimal application that can set up a shipment and then pass that to the legacy system through a translation layer for booking and support operations. Because we built the translation layer specifically to protect our developing model from the influence of the legacy design, this translation is an ANTICORRUPTION LAYER.

</template>
<template #vi>

Để có một lần phát hành nhỏ, nhanh đầu tiên, chúng ta sẽ viết một ứng dụng tối thiểu có thể thiết lập một lô hàng và sau đó chuyển nó sang hệ thống kế thừa qua một lớp dịch thuật để đặt chỗ và các hoạt động hỗ trợ. Vì chúng ta đã xây dựng lớp dịch thuật đặc biệt để bảo vệ model đang phát triển của chúng ta khỏi ảnh hưởng của thiết kế kế thừa, bản dịch này là một ANTICORRUPTION LAYER.

</template>
</Parallel>

<Parallel>
<template #en>

Initially, the ANTICORRUPTION LAYER will accept the objects representing a shipment, convert them, pass them to the legacy system and request a booking, and then capture the confirmation and translate it back into the confirmation object of the new design. This isolation will allow us to develop our new application mostly independently of the old one, though we'll have to invest quite a bit in translation.

</template>
<template #vi>

Ban đầu, ANTICORRUPTION LAYER sẽ chấp nhận các đối tượng đại diện cho một lô hàng, chuyển đổi chúng, chuyển chúng sang hệ thống kế thừa và yêu cầu đặt chỗ, rồi nắm bắt xác nhận và dịch nó lại thành đối tượng xác nhận của thiết kế mới. Sự cô lập này sẽ cho phép chúng ta phát triển ứng dụng mới phần lớn độc lập với ứng dụng cũ, mặc dù chúng ta sẽ phải đầu tư khá nhiều vào việc dịch thuật.

</template>
</Parallel>

<Parallel>
<template #en>

With each successive release, the new system can either take over more functions of the legacy or simply add new value without replacing existing capabilities, depending on later decisions. This flexibility, and the ability to continually operate the combined system while making a gradual transition, probably makes it worth the expense to build the ANTICORRUPTION LAYER.

</template>
<template #vi>

Với mỗi lần phát hành kế tiếp, hệ thống mới có thể tiếp quản thêm các chức năng của hệ thống kế thừa hoặc đơn giản là thêm giá trị mới mà không thay thế các khả năng hiện có, tùy thuộc vào các quyết định sau. Sự linh hoạt này, và khả năng liên tục vận hành hệ thống kết hợp trong khi thực hiện chuyển đổi dần dần, có lẽ làm cho việc xây dựng ANTICORRUPTION LAYER đáng với chi phí.

</template>
</Parallel>

<BiHeading anchor="anticorruption-layer-s5" en="A Cautionary Tale" vi="Một câu chuyện cảnh báo" />

<Parallel>
<template #en>

To protect their frontiers from raids by neighboring nomadic warrior tribes, the early Chinese built the Great Wall. It was not an impenetrable barrier, but it allowed a regulated commerce with neighbors while providing an impediment to invasion and other unwanted influence. For two thousand years it defined a boundary that helped the Chinese agricultural civilization to define itself with less disruption from the chaos outside.

</template>
<template #vi>

Để bảo vệ biên giới khỏi sự tấn công của các bộ lạc chiến binh du mục láng giềng, người Trung Quốc cổ đại đã xây dựng Vạn Lý Trường Thành. Nó không phải là một rào cản không thể vượt qua, nhưng nó cho phép thương mại được quy định với các nước láng giềng trong khi cung cấp rào cản đối với sự xâm lược và ảnh hưởng không mong muốn khác. Trong hai nghìn năm, nó đã xác định một ranh giới giúp nền văn minh nông nghiệp Trung Quốc tự định hình ít bị gián đoạn hơn bởi sự hỗn loạn bên ngoài.

</template>
</Parallel>

<Parallel>
<template #en>

Although China might not have become so distinct a culture without the Great Wall, the Wall's construction was immensely expensive and bankrupted at least one dynasty, probably contributing to its fall. The benefits of isolation strategies must be balanced against their costs. There is a time to be pragmatic and make measured revisions to the model, so that it can fit more smoothly with foreign ones.

</template>
<template #vi>

Mặc dù Trung Quốc có thể đã không trở thành một nền văn hóa đặc biệt như vậy nếu không có Vạn Lý Trường Thành, nhưng việc xây dựng Vạn Lý Trường Thành cực kỳ tốn kém và đã làm sạt nghiệp ít nhất một triều đại, có lẽ góp phần vào sự sụp đổ của nó. Lợi ích của các chiến lược cách ly phải được cân bằng với chi phí của chúng. Có thời điểm cần thực dụng và thực hiện các sửa đổi được đo lường đối với model, để nó có thể khớp mượt mà hơn với các model ngoại lai.

</template>
</Parallel>

<Parallel>
<template #en>

There is overhead involved in any integration, from full-on CONTINUOUS INTEGRATION inside a single BOUNDED CONTEXT, through the lesser commitments of SHARED KERNELS or CUSTOMER/SUPPLIER DEVELOPER TEAMS, to the one-sidedness of the CONFORMIST and the defensive posture of the ANTICORRUPTION LAYER. Integration can be very valuable, but it is always expensive. We should be sure it is really needed . . . .

</template>
<template #vi>

Có chi phí liên quan đến bất kỳ tích hợp nào, từ TÍCH HỢP LIÊN TỤC toàn diện bên trong một BOUNDED CONTEXT, qua các cam kết ít hơn của SHARED KERNEL hay CUSTOMER/SUPPLIER DEVELOPER TEAMS, đến sự một chiều của CONFORMIST và tư thế phòng thủ của ANTICORRUPTION LAYER. Tích hợp có thể rất có giá trị, nhưng nó luôn tốn kém. Chúng ta nên chắc chắn rằng nó thực sự cần thiết...

</template>
</Parallel>

