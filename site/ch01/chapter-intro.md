---
title: "Chapter 1: Crunching Knowledge"
description: "Chương 1: Chắt lọc tri thức"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phần I: Đưa mô hình miền vào vận hành</span><span class=\"nav-en\">Part I: Putting the Domain Model to Work</span></span>"
  link: "/ch01/part-1-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thành phần của việc mô hình hóa hiệu quả</span><span class=\"nav-en\">Ingredients of Effective Modeling</span></span>"
  link: "/ch01/ingredients-of-effective-modeling"
---

<BiHeading :level="1" anchor="ch01-title" en="Chapter 1: Crunching Knowledge" vi="Chương 1: Chắt lọc tri thức" />

<Parallel>
<template #en>

Afew years ago, I set out to design a specialized software tool for printed-circuit board (PCB) design. One catch: I didn't know anything about electronic hardware. I had access to some PCB designers, of course, but they typically got my head spinning in three minutes. How was I going to understand enough to write this software? I certainly wasn't going to become an electrical engineer before the delivery deadline!

</template>
<template #vi>

Mấy năm trước, tôi nhận thiết kế một công cụ phần mềm chuyên dụng cho thiết kế bảng mạch in (PCB). Điều trớ trêu: tôi không biết gì về phần cứng điện tử. Dĩ nhiên tôi có thể tiếp cận mấy người thiết kế PCB, nhưng thường thì chỉ ba phút sau họ đã khiến đầu tôi quay như guồng. Tôi sẽ hiểu tới mức nào mới đủ để viết phần mềm này? Chắc chắn tôi không thể thành kỹ sư điện tử trước hạn bàn giao!

</template>
</Parallel>

<Parallel>
<template #en>

We tried having the PCB designers tell me exactly what the software should do. Bad idea. They were great circuit designers, but their software ideas usually involved reading in an ASCII file, sorting it, writing it back out with some annotation, and producing a report. This was clearly not going to lead to the leap forward in productivity that they were looking for.

</template>
<template #vi>

Chúng tôi thử để các designer PCB nói chính xác cho tôi phần mềm nên làm gì. Ý tồi. Họ là những người thiết kế mạch tuyệt vời, nhưng ý tưởng phần mềm của họ thường xoay quanh đọc một file ASCII, sắp xếp, ghi ra kèm vài chú thích, và in một báo cáo. Rõ ràng điều đó không thể dẫn tới cú nhảy vọt về năng suất mà họ hằng mong.

</template>
</Parallel>

<Parallel>
<template #en>

The first few meetings were discouraging, but there was a glimmer of hope in the reports they asked for. They always involved "nets" and various details about them. A net, in this domain, is essentially a wire conductor that can connect any number of components on a PCB and carry an electrical signal to everything it is connected to. We had the first element of the domain model.

</template>
<template #vi>

Vài buổi họp đầu thật nản, nhưng vẫn lóe lên một tia hy vọng nơi những báo cáo họ yêu cầu. Báo cáo nào cũng quanh quẩn "net" cùng bao chi tiết về nó. Trong domain này, net về bản chất là một đường dẫn điện có thể nối bất kỳ số lượng linh kiện nào trên PCB và đưa tín hiệu điện tới mọi thứ kết nối với nó. Chúng tôi có phần tử đầu tiên của domain model.

</template>
</Parallel>

<figure id="fig-1-2" data-figs="1.2">
  <img src="/figs/ch01/fig-1-2.png" alt="Fig. 1.2" />
  <figcaption><strong>Fig. 1.2</strong> <br><strong>Hình 1.2</strong></figcaption>
</figure>

<Parallel>
<template #en>

I started drawing diagrams for them as we discussed the things they wanted the software to do. I used an informal variant of object interaction diagrams to walk through scenarios.

</template>
<template #vi>

Tôi bắt đầu vẽ sơ đồ cho họ trong lúc chúng tôi bàn về những thứ họ muốn phần mềm làm. Tôi dùng một biến thể không chính thức của sơ đồ tương tác đối tượng để cùng đi qua từng kịch bản.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch01/misc-002.png" alt="illustration" />

<Parallel>
<template #en>

PCB Expert 1: The components wouldn't have to be chips.

</template>
<template #vi>

Chuyên gia PCB 1: Các linh kiện thì đâu nhất thiết phải là chip.

</template>
</Parallel>

<Parallel>
<template #en>

Developer (Me): So I should just call them "components"?

</template>
<template #vi>

Developer (tôi): Vậy tôi cứ gọi chúng là "component"?

</template>
</Parallel>

<Parallel>
<template #en>

- Expert 1: We call them "component instances." There could be many of the same component.
- Expert 2: The "net" box looks just like a component instance.
- Expert 1: He's not using our notation. Everything is a box for them, I guess.
- Developer: Sorry to say, yes. I guess I'd better explain this notation a little more.

</template>
<template #vi>

- Chuyên gia 1: Chúng tôi gọi chúng là "component instance". Có thể có nhiều instance của cùng một component.
- Chuyên gia 2: Hộp "net" trông y như một component instance.
- Chuyên gia 1: Anh ấy không dùng ký hiệu của chúng tôi. Với họ, thứ gì cũng là hộp, tôi đoán vậy.
- Developer: Tiếc là đúng thế. Tôi nên giải thích thêm một chút về bộ ký hiệu này.

</template>
</Parallel>

<Parallel>
<template #en>

They constantly corrected me, and as they did I started to learn. We ironed out collisions and ambiguities in their terminology and differences between their technical opinions, and they learned. They began to explain things more precisely and consistently, and we started to develop a model together.

</template>
<template #vi>

Họ liên tục chỉnh tôi, và trong quá trình ấy tôi bắt đầu học. Chúng tôi dọn thẳng những va chạm và mơ hồ trong thuật ngữ của họ cùng những khác biệt giữa các quan điểm kỹ thuật, và họ cũng học. Họ bắt đầu giải thích mọi thứ chính xác và nhất quán hơn, và chúng tôi bắt đầu cùng phát triển một model.

</template>
</Parallel>

<Parallel>
<template #en>

- Expert 1: It isn't enough to say a signal arrives at a ref-des, we have to know the pin.
- Developer: Ref-des?
- Expert 2: Same thing as a component instance. Ref-des is what it's called in a particular tool we use.
- Expert 1: Anyhow, a net connects a particular pin of one instance to a particular pin of another.
- Developer: Are you saying that a pin belongs to only one component instance and connects to only one net?

</template>
<template #vi>

- Chuyên gia 1: Chỉ nói tín hiệu đến một ref-des là chưa đủ, chúng ta phải biết pin.
- Developer: Ref-des?
- Chuyên gia 2: Cũng chính là component instance. Ref-des là cách một tool cụ thể chúng tôi dùng gọi nó.
- Chuyên gia 1: Dù sao thì, một net nối một pin cụ thể của instance này tới một pin cụ thể của instance khác.
- Developer: Các anh đang nói một pin chỉ thuộc về đúng một component instance và chỉ nối với đúng một net?

</template>
</Parallel>

<Parallel>
<template #en>

Expert 1: Yes, that's right.

</template>
<template #vi>

Chuyên gia 1: Đúng, chính xác.

</template>
</Parallel>

<Parallel>
<template #en>

- Expert 2: Also, every net has a topology, an arrangement that determines the way the elements of the net connect.

</template>
<template #vi>

- Chuyên gia 2: Ngoài ra, net nào cũng có một topology — một cách sắp đặt quyết định các phần tử của net nối với nhau ra sao.

</template>
</Parallel>

<Parallel>
<template #en>

Developer: OK, how about this?

</template>
<template #vi>

Developer: Được rồi, thế này thì sao?

</template>
</Parallel>

<figure id="fig-1-4" data-figs="1.4">
  <img src="/figs/ch01/fig-1-4.png" alt="Fig. 1.4" />
  <figcaption><strong>Fig. 1.4</strong> <br><strong>Hình 1.4</strong></figcaption>
</figure>

<Parallel>
<template #en>

To focus our exploration, we limited ourselves, for a while, to studying one particular feature. A "probe simulation" would trace the propagation of a signal to detect likely sites of certain kinds of problems in the design.

</template>
<template #vi>

Để việc thăm dò có trọng tâm, trong một thời gian chúng tôi giới hạn mình vào việc nghiên cứu một tính năng riêng biệt. Một "probe simulation" sẽ truy vết sự lan truyền của tín hiệu nhằm phát hiện những vị trí khả nghi của một số loại vấn đề trong thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

- Developer: I understand how the signal gets carried by the Net to all the Pins attached, but how does it go any further than that? Does the Topology have something to do with it?
- Expert 2: No. The component pushes the signal through.
- Developer: We certainly can't model the internal behavior of a chip. That's way too complicated.
- Expert 2: We don't have to. We can use a simplification. Just a list of pushes through the component from certain Pins to certain others.

</template>
<template #vi>

- Developer: Tôi hiểu tín hiệu được Net mang tới mọi Pin gắn vào nó, nhưng làm sao nó đi tiếp qua đó? Chẳng liên quan gì tới Topology chứ?
- Chuyên gia 2: Không. Chính linh kiện đẩy tín hiệu đi qua.
- Developer: Chúng ta chắc chắn không thể mô hình hóa hành vi bên trong của chip. Cái đó phức tạp quá.
- Chuyên gia 2: Không cần phải vậy. Ta có thể dùng một sự giản lược: chỉ cần một danh sách các phép đẩy qua linh kiện, từ một số Pin sang một số Pin khác.

</template>
</Parallel>

<figure id="fig-1-3" data-figs="1.3">
  <img src="/figs/ch01/fig-1-3.png" alt="Fig. 1.3" />
  <figcaption><strong>Fig. 1.3</strong> <br><strong>Hình 1.3</strong></figcaption>
</figure>

<Parallel>
<template #en>

- Developer: But what exactly do you need to know from this computation?
- Expert 2: We'd be looking for long signal delays-say, any signal path that was more than two or three hops. It's a rule of thumb. If the path is too long, the signal may not arrive during the clock cycle.
- Developer: More than three hops. . . . So we need to calculate the path lengths. And what counts as a hop?
- Expert 2: Each time the signal goes over a Net, that's one hop.
- Developer: So we could pass the number of hops along, and a Net could increment it, like this.

</template>
<template #vi>

- Developer: Nhưng chính xác các anh cần biết gì từ phép tính này?
- Chuyên gia 2: Chúng tôi tìm những độ trễ tín hiệu dài — ví như bất kỳ đường tín hiệu nào hơn hai ba bước nhảy. Đó là quy tắc kinh nghiệm. Đường đi quá dài thì tín hiệu có thể không tới kịp trong một chu kỳ clock.
- Developer: Hơn ba bước nhảy… Vậy ta cần tính độ dài đường đi. Và cái gì tính là một bước nhảy?
- Chuyên gia 2: Mỗi lần tín hiệu đi qua một Net, đó là một bước nhảy.
- Developer: Vậy ta có thể truyền số bước nhảy dọc theo đường đi, và một Net có thể cộng thêm một, như thế này.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="1.5">Figure 1.5</FigRef>

</template>
<template #vi>

<FigRef figs="1.5">Hình 1.5</FigRef>

</template>
</Parallel>

<figure id="fig-1-5" data-figs="1.5">
  <img src="/figs/ch01/fig-1-5.png" alt="Fig. 1.5" />
  <figcaption><strong>Fig. 1.5</strong> <br><strong>Hình 1.5</strong></figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="1.6">Figure 1.6</FigRef>

</template>
<template #vi>

<FigRef figs="1.6">Hình 1.6</FigRef>

</template>
</Parallel>

<Parallel>
<template #en>

- Developer: The only part that isn't clear to me is where the "pushes" come from. Do we store that data for every Component Instance?
- Expert 2: The pushes would be the same for all the instances of a component.
- Developer: So the type of component determines the pushes. They'll be the same for every instance?

</template>
<template #vi>

- Developer: Phần duy nhất còn chưa rõ với tôi là các "phép đẩy" lấy từ đâu ra. Ta có lưu dữ liệu đó cho từng Component Instance không?
- Chuyên gia 2: Các phép đẩy sẽ giống nhau cho mọi instance của một component.
- Developer: Vậy loại component quyết định các phép đẩy. Chúng sẽ giống nhau cho mọi instance?

</template>
</Parallel>

<figure id="fig-1-6" data-figs="1.6">
  <img src="/figs/ch01/fig-1-6.png" alt="Fig. 1.6" />
  <figcaption><strong>Fig. 1.6</strong> <br><strong>Hình 1.6</strong></figcaption>
</figure>

<Parallel>
<template #en>

- Expert 2: I'm not sure exactly what some of this means, but I would imagine storing push-throughs for each component would look something like that.
- Developer: Sorry, I got a little too detailed there. I was just thinking it through . . . . So, now, where does the Topology come into it?
- Expert 1: That's not used for the probe simulation.
- Developer: Then I'm going to drop it out for now, OK? We can bring it back when we get to those features.

</template>
<template #vi>

- Chuyên gia 2: Tôi không chắc chính xác một số chỗ nghĩa là gì, nhưng tôi hình dung việc lưu các push-through cho từng component sẽ trông đại loại như vậy.
- Developer: Xin lỗi, tôi đi vào chi tiết quá đà. Tôi chỉ đang suy ngẫm cho hết… Vậy giờ, chỗ nào Topology tham gia vào?
- Chuyên gia 1: Không dùng tới trong probe simulation.
- Developer: Vậy tôi sẽ tạm gỡ nó ra, được không? Ta có thể mang nó trở lại khi tới những tính năng kia.

</template>
</Parallel>

<Parallel>
<template #en>

And so it went (with much more stumbling than is shown here). Brainstorming and refining; questioning and explaining. The model developed along with my understanding of the domain and their understanding of how the model would play into the solution. A class diagram representing that early model looks something like this.

</template>
<template #vi>

Và cứ thế tiếp diễn (với nhiều vấp váp hơn nhiều so với phần trình bày ở đây). Brainstorm và tinh chỉnh; hỏi và giải thích. Model lớn lên cùng lúc với sự hiểu biết của tôi về domain và sự hiểu biết của họ về chỗ model sẽ đóng vai nào trong lời giải. Một sơ đồ lớp thể hiện model sớm ấy trông đại khái như sau.

</template>
</Parallel>

<figure id="fig-1-7" data-figs="1.7">
  <img src="/figs/ch01/fig-1-7.png" alt="Fig. 1.7" />
  <figcaption><strong>Fig. 1.7</strong> <br><strong>Hình 1.7</strong></figcaption>
</figure>

<Parallel>
<template #en>

After a couple more part-time days of this, I felt I understood enough to attempt some code. I wrote a very simple prototype, driven by an automated test framework. I avoided all infrastructure. There was no persistence, and no user interface (UI). This allowed me to concentrate on the behavior. I was able to demonstrate a simple probe simulation in just a few more days. Although it used dummy data and wrote raw text to the console, it was nonetheless doing the actual computation of path lengths using Java objects. Those Java objects reflected a model shared by the domain experts and myself.

</template>
<template #vi>

Sau thêm vài ngày làm bán thời gian kiểu này, tôi thấy mình đã hiểu đủ để thử viết code. Tôi viết một prototype rất đơn giản, dẫn dắt bằng một khung kiểm thử tự động. Tôi né toàn bộ hạ tầng. Không có lưu trữ, cũng không có giao diện người dùng (UI). Điều đó cho phép tôi tập trung vào hành vi. Chỉ vài ngày sau nữa, tôi đã có thể trình diễn một probe simulation đơn giản. Dù nó dùng dữ liệu giả và ghi chữ thô ra console, nó vẫn đang thực hiện đúng phép tính độ dài đường đi bằng các đối tượng Java. Những đối tượng Java ấy phản chiếu một model dùng chung giữa chuyên gia domain và chính tôi.

</template>
</Parallel>

<Parallel>
<template #en>

The concreteness of this prototype made clearer to the domain experts what the model meant and how it related to the functioning software. From that point, our model discussions became more interactive, as they could see how I incorporated my newly acquired knowledge into the model and then into the software. And they had concrete feedback from the prototype to evaluate their own thoughts.

</template>
<template #vi>

Tính cụ thể của prototype này khiến chuyên gia domain thấy rõ hơn model nghĩa là gì và nó gắn với phần mềm chạy được ra sao. Từ điểm ấy, các buổi bàn model của chúng tôi tương tác hơn hẳn, vì họ nhìn thấy tôi hòa tri thức mới nhặt được vào model rồi vào phần mềm. Và họ có phản hồi cụ thể từ prototype để tự đánh giá suy nghĩ của mình.

</template>
</Parallel>

<Parallel>
<template #en>

Embedded in that model, which naturally became much more complicated than the one shown here, was knowledge about the domain of PCB relevant to the problems we were solving. It consolidated many synonyms and slight variations in descriptions. It excluded hundreds of facts that the engineers understood but that were not directly relevant, such as the actual digital features of the components. A software specialist like me could look at the diagrams and in minutes start to get a grip on what the software was about. He or she would have a framework to organize new information and learn faster, to make better guesses about what was important and what was not, and to communicate better with the PCB engineers.

</template>
<template #vi>

Nhúng trong model ấy — vốn dĩ trở nên phức tạp hơn nhiều so với điều được trình bày ở đây — là tri thức về domain PCB liên quan đến những bài toán chúng tôi đang giải. Nó hợp nhất nhiều từ đồng nghĩa và những biến thể nhẹ trong cách mô tả. Nó loại ra hàng trăm sự kiện mà các kỹ sư hiểu nhưng không trực tiếp liên quan, chẳng hạn các đặc tính số thực của linh kiện. Một chuyên gia phần mềm như tôi có thể nhìn vào các sơ đồ và sau vài phút bắt đầu nắm được phần mềm đang nói về cái gì. Người ấy sẽ có sẵn một khung để tổ chức thông tin mới, học nhanh hơn, đoán chính xác hơn về điều gì quan trọng hay không, và giao tiếp tốt hơn với các kỹ sư PCB.

</template>
</Parallel>

<Parallel>
<template #en>

As the engineers described new features they needed, I made them walk me through scenarios of how the objects interacted. When the model objects couldn't carry us through an important scenario, we brainstormed new ones or changed old ones, crunching their knowledge. We refined the model; the code coevolved. A few months later the PCB engineers had a rich tool that exceeded their expectations.

</template>
<template #vi>

Khi các kỹ sư mô tả tính năng mới họ cần, tôi nhờ họ dắt tôi đi qua từng kịch bản về cách các đối tượng tương tác. Khi các đối tượng của model không đưa chúng tôi trọn một kịch bản quan trọng, chúng tôi brainstorm đối tượng mới hoặc thay đổi đối tượng cũ, chắt lọc tri thức của họ. Chúng tôi tinh chỉnh model; code cùng tiến hóa. Vài tháng sau, các kỹ sư PCB có trong tay một công cụ giàu chức năng vượt cả kỳ vọng của họ.

</template>
</Parallel>
