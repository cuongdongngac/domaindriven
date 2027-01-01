---
title: "SEGREGATED CORE"
description: "Segregated Core — tách lõi"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cơ chế gắn kết (cohesive mechanism)</span><span class=\"nav-en\">COHESIVE MECHANISMS</span></span>"
  link: "/ch15/cohesive-mechanisms"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Abstract Core — lõi trừu tượng</span><span class=\"nav-en\">ABSTRACT CORE</span></span>"
  link: "/ch15/abstract-core"
---

<BiHeading anchor="segregated-core" en="SEGREGATED CORE" vi="Segregated Core — tách lõi" />

<Parallel>
<template #en>

Elements in the model may partially serve the CORE DOMAIN and partially play supporting roles. CORE elements may be tightly coupled to generic ones. The conceptual cohesion of the CORE may not be strong or visible. All this clutter and entanglement chokes the CORE. Designers can't clearly see the most important relationships, leading to a weak design.

</template>
<template #vi>

Các phần tử trong model có thể một phần phục vụ CORE DOMAIN, một phần đóng vai hỗ trợ. Các phần tử CORE có thể bị ghép chặt với các phần tử generic. Tính gắn kết khái niệm của CORE có thể không mạnh hoặc không thấy được. Toàn bộ sự rối rắm và quấn vào nhau ấy bóp nghẹt CORE. Người thiết kế không thấy rõ các quan hệ quan trọng nhất, dẫn tới một thiết kế yếu.

</template>
</Parallel>

<Parallel>
<template #en>

By factoring out GENERIC SUBDOMAINS, you clear away some of the obscuring detail from the domain, making the CORE more visible. But it is hard work identifying and clarifying all these subdomains, and some of them don't seem worth the trouble. Meanwhile, the allimportant CORE DOMAIN is left entangled with the residue.

</template>
<template #vi>

Bằng cách tách các GENERIC SUBDOMAIN ra, bạn dọn bớt được chi tiết che mắt khỏi domain, làm CORE dễ thấy hơn. Nhưng việc nhận diện và làm sáng tỏ toàn bộ các subdomain ấy rất nặng, và vài cái trong đó trông không đáng công. Trong lúc đó, CORE DOMAIN tối quan trọng vẫn còn quấn vào phần dư.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vậy nên:

</template>
</Parallel>

<Parallel>
<template #en>

Refactor the model to separate the CORE concepts from supporting players (including ill-defined ones) and strengthen the cohesion of the CORE while reducing its coupling to other code. Factor all generic or supporting elements into other objects and place them into other packages, even if this means refactoring the model in ways that separate highly coupled elements.

</template>
<template #vi>

Tái cấu trúc model để tách các khái niệm CORE khỏi các vai hỗ trợ (kể cả những vai còn mơ hồ), tăng tính gắn kết của CORE đồng thời giảm coupling của nó với code khác. Tách mọi phần tử generic hay hỗ trợ vào các object khác và đặt chúng vào các package khác, kể cả khi điều đó có nghĩa là tái cấu trúc model theo cách chia rẽ những phần tử vốn ghép chặt với nhau.

</template>
</Parallel>

<Parallel>
<template #en>

This is basically taking the same principles we applied to GENERIC SUBDOMAINS but from the other direction. The cohesive subdomains that are central to our application can be identified and partitioned into coherent packages of their own. What is done with the undifferentiated mass left behind is important, but not as important. It can be left more or less where it was, or placed into packages based on prominent classes. Eventually, more and more of the residue can be factored into GENERIC SUBDOMAINS, but in the short term any easy solution will do, just so the focus on the SEGREGATED CORE is retained.

</template>
<template #vi>

Về bản chất, đây là áp dụng cùng những nguyên tắc đã dùng cho GENERIC SUBDOMAIN, nhưng từ chiều ngược lại. Các subdomain gắn kết, trung tâm với ứng dụng của ta có thể được nhận diện và phân vùng thành các package mạch lạc riêng của chúng. Cái làm với khối vô định để lại sau đó thì quan trọng, nhưng không quan trọng bằng. Nó có thể nằm lại gần như chỗ cũ, hoặc được đặt vào các package dựa trên các class nổi bật. Dần dần, càng nhiều phần dư có thể được tách thành GENERIC SUBDOMAIN; nhưng trong ngắn hạn, nghiệm nào dễ cũng được, miễn là giữ được tiêu điểm vào SEGREGATED CORE.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch15/misc-082.png" alt="illustration" />

<Parallel>
<template #en>

The steps needed to refactor to SEGREGATED CORE are typically something like these:

</template>
<template #vi>

Các bước cần để tái cấu trúc sang SEGREGATED CORE thường đại loại như thế này:

</template>
</Parallel>

<Parallel>
<template #en>

1. Identify a CORE subdomain (possibly drawing from the distillation document).

</template>
<template #vi>

1. Nhận diện một subdomain CORE (có thể rút từ tài liệu chưng cất).

</template>
</Parallel>

<Parallel>
<template #en>

2. Move related classes to a new MODULE, named for the concept that relates them.
3. Refactor code to sever data and functionality that are not directly expressions of the concept. Put the removed aspects into (possibly new) classes in other packages. Try to place them with conceptually related tasks, but don't waste too much time being perfect. Keep focused on scrubbing the CORE subdomain and making the references from it to other packages explicit and selfexplanatory.
4. Refactor the newly SEGREGATED CORE MODULE to make its relationships and interactions simpler and more communicative, and to minimize and clarify its relationships with other MODULES. (This becomes an ongoing refactoring objective.)
5. Repeat with another CORE subdomain until the SEGREGATED CORE is complete.

</template>
<template #vi>

2. Chuyển các class liên quan sang một MODULE mới, đặt tên theo khái niệm liên kết chúng.
3. Tái cấu trúc code để cắt đứt những dữ liệu và chức năng không trực tiếp là biểu đạt của khái niệm. Đặt các khía cạnh bị gỡ ra vào các class (có thể mới) trong các package khác. Cố đặt chúng cạnh các nhiệm vụ liên quan về khái niệm, nhưng đừng tốn quá nhiều thời gian cho sự hoàn hảo. Giữ tập trung vào cọ sạch subdomain CORE, và làm cho các tham chiếu từ nó sang package khác trở nên tường minh và tự giải thích.
4. Tái cấu trúc MODULE SEGREGATED CORE mới để các quan hệ và tương tác của nó đơn giản và dễ trao đổi hơn, và để tối thiểu hóa cũng như làm sáng tỏ các quan hệ của nó với các MODULE khác. (Việc này trở thành một mục tiêu tái cấu trúc liên tục.)
5. Lặp lại với một subdomain CORE khác, cho tới khi SEGREGATED CORE hoàn tất.

</template>
</Parallel>

<BiHeading anchor="segregated-core-s1" en="The Costs of Creating a SEGREGATED CORE" vi="Chi phí của việc tạo một SEGREGATED CORE" />

<Parallel>
<template #en>

Segregating the CORE will sometimes make relationships with tightly coupled non-CORE classes more obscure or even more complicated, but that cost is outweighed by the benefit of clarifying the CORE DOMAIN and making it much easier to work on.

</template>
<template #vi>

Tách CORE đôi khi làm các quan hệ với các class không thuộc CORE vốn ghép chặt trở nên tối hơn hoặc thậm chí phức tạp hơn, nhưng cái giá ấy bị áp đảo bởi lợi ích làm sáng CORE DOMAIN và giúp việc làm trên nó dễ hơn nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

The SEGREGATED CORE will let you enhance the cohesion of that CORE DOMAIN. There are many meaningful ways of breaking down a model, and sometimes in the creation of a SEGREGATED CORE a nicely cohesive MODULE may be broken, sacrificing that cohesion for the sake of bringing out the cohesiveness of the CORE DOMAIN. This is a net gain, because the greatest value-added of enterprise software comes from the enterprise-specific aspects of the model.

</template>
<template #vi>

SEGREGATED CORE cho phép bạn tăng tính gắn kết của CORE DOMAIN ấy. Có nhiều cách có nghĩa để bẻ một model, và đôi khi trong việc tạo SEGREGATED CORE, một MODULE gắn kết đẹp có thể bị bẻ, hi sinh tính gắn kết đó để làm nổi bật tính gắn kết của CORE DOMAIN. Đây là một lãi ròng, vì phần giá trị gia tăng lớn nhất của phần mềm doanh nghiệp đến từ các khía cạnh riêng của doanh nghiệp trong model.

</template>
</Parallel>

<Parallel>
<template #en>

The other cost, of course, is that segregating the CORE is a lot of work. It must be acknowledged that a decision to go to a SEGREGATED CORE will potentially absorb developers in changes all over the system.

</template>
<template #vi>

Cái giá khác, dĩ nhiên, là việc tách CORE tốn rất nhiều công. Phải thừa nhận rằng một quyết định chuyển sang SEGREGATED CORE có khả năng hút developer vào thay đổi khắp nơi trong hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

The time to chop out a SEGREGATED CORE is when you have a large BOUNDED CONTEXT that is critical to the system, but where the essential part of the model is being obscured by a great deal of supporting capability.

</template>
<template #vi>

Đúng thời điểm để chặt ra một SEGREGATED CORE là khi bạn có một BOUNDED CONTEXT lớn, then chốt đối với hệ thống, nhưng phần thiết yếu của model đang bị một khối lượng lớn năng lực hỗ trợ che khuất.

</template>
</Parallel>

<BiHeading anchor="segregated-core-s2" en="Evolving Team Decision" vi="Một quyết định nhóm tiến hóa theo thời gian" />

<Parallel>
<template #en>

As with many strategic design decisions, an entire team must move to a SEGREGATED CORE together. This step requires a team decision process and a team disciplined and coordinated enough to carry out the decision. The challenge is to constrain everyone to use the same definition of the CORE while not freezing that decision. Because the CORE DOMAIN evolves just like every other aspect of a design, experience working with a SEGREGATED CORE will lead to new insights into what is essential and what is a supporting element. Those insights should feed back into a refined definition of the CORE DOMAIN and of the SEGREGATED CORE MODULES.

</template>
<template #vi>

Như nhiều quyết định thiết kế chiến lược khác, cả một nhóm phải cùng chuyển sang SEGREGATED CORE. Bước này đòi một quy trình quyết định của nhóm, và một nhóm đủ kỷ luật và phối hợp để thực thi quyết định. Thách thức là buộc mọi người dùng cùng một định nghĩa của CORE, mà không đóng băng quyết định ấy. Vì CORE DOMAIN tiến hóa y như mọi khía cạnh khác của thiết kế, kinh nghiệm làm việc với SEGREGATED CORE sẽ dẫn tới những hiểu biết mới về cái gì thiết yếu và cái gì là phần tử hỗ trợ. Những hiểu biết ấy phải phản hồi vào định nghĩa được tinh luyện của CORE DOMAIN và của các MODULE SEGREGATED CORE.

</template>
</Parallel>

<Parallel>
<template #en>

This means that new insights must be shared with the team on an ongoing basis, but an individual (or programming pair) cannot act on those insights unilaterally. Whatever the process is for joint decisions, whether consensus or team leader directive, it must be agile enough to make repeated course corrections. Communication must be effective enough to keep everyone together in one view of the CORE.

</template>
<template #vi>

Điều đó nghĩa là những hiểu biết mới phải được chia sẻ với nhóm một cách liên tục, nhưng một cá nhân (hoặc một cặp lập trình) không thể đơn phương hành động theo chúng. Dù quy trình quyết định chung là gì — đồng thuận hay chỉ thị của trưởng nhóm — nó phải đủ linh hoạt để thực hiện các lần chỉnh hướng lặp lại. Giao tiếp phải đủ hiệu quả để giữ mọi người trong cùng một cái nhìn về CORE.

</template>
</Parallel>

<BiHeading anchor="segregated-core-s3" en="Example" vi="Ví dụ" />

<BiHeading anchor="segregated-core-s4" en="Segregating the CORE of a Cargo Shipping Model" vi="Tách CORE của một model vận tải cargo" />

<Parallel>
<template #en>

We start with the model shown in Figure 15.2 as the basis of software for cargo shipping coordination.

</template>
<template #vi>

Ta khởi đầu với model trong Hình 15.2 làm nền tảng cho phần mềm điều phối vận tải cargo.

</template>
</Parallel>

<Parallel>
<template #en>

Note that this is highly simplified compared to what would likely be needed for a real application. A realistic model would be too cumbersome for an example. Therefore, although this example may not be complicated enough to drive us to a SEGREGATED CORE, take a leap of imagination to treat this model as being too complex to interpret easily and deal with as a whole.

</template>
<template #vi>

Để ý rằng đây được giản lược rất nặng so với cái mà một ứng dụng thật nhiều khả năng cần. Một model thực tế sẽ quá cồng kềnh cho một ví dụ. Vì vậy, dù ví dụ này có thể chưa đủ phức tạp để đẩy ta tới SEGREGATED CORE, hãy nhảy một bước tưởng tượng, coi model này là quá phức tạp để dễ diễn giải và xử lý như một tổng thể.

</template>
</Parallel>

<Parallel>
<template #en>

Now, what is the essence of the shipping model? Usually a good place to start looking is the "bottom line." This might lead us to focus on pricing and invoices. But we really need to look at the DOMAIN VISION STATEMENT. Here is an excerpt from this one.

</template>
<template #vi>

Giờ, bản chất của model vận tải là gì? Thường một chỗ tốt để bắt đầu nhìn là "dòng cuối cùng" — điều có thể dẫn ta tập trung vào định giá và hóa đơn. Nhưng thực ra ta cần nhìn vào DOMAIN VISION STATEMENT. Đây là một đoạn trích từ bản tuyên ngôn này.

</template>
</Parallel>

<Parallel>
<template #en>

. . . Increase visibility of operations and provide tools to fulfill customer requirements faster and more reliably . . .

</template>
<template #vi>

. . . Tăng khả năng nhìn thấy vận hành và cung cấp các công cụ đáp ứng yêu cầu khách hàng nhanh hơn và tin cậy hơn . . .

</template>
</Parallel>

<Parallel>
<template #en>

This application is not being designed for the sales department. It is going to be used by the front-line operators of the company. So let's relegate all money-related issues to (admittedly important) supporting roles. Someone has already placed some of these items into a separate package (Billing). We can keep that, and further recognize that it plays a supporting role.

</template>
<template #vi>

Ứng dụng này không được thiết kế cho phòng kinh doanh. Nó sẽ được dùng bởi những người vận hành tuyến đầu của công ty. Vậy hãy hạ mọi vấn đề liên quan tới tiền xuống các vai hỗ trợ (dù vẫn quan trọng). Ai đó đã đặt một số món trong số này vào một package riêng (Billing). Ta có thể giữ điều đó, và nhận thêm rằng nó đóng vai hỗ trợ.

</template>
</Parallel>

<figure id="fig-15-3" data-figs="15.3">
  <img src="/figs/ch15/fig-15-3.png" alt="Fig. 15.3" />
  <figcaption><strong>Fig. 15.3</strong> Reliable delivery in adherence with customer requirements is the core goal of this project.<br><strong>Hình 15.3</strong> Giao hàng tin cậy đúng yêu cầu khách hàng là mục tiêu lõi của dự án này.</figcaption>
</figure>

<Parallel>
<template #en>

The focus needs to be on the cargo handling: delivery of the cargo according to customer requirements. Extracting the classes most directly involved in these activities produces a SEGREGATED CORE in a new package called Delivery, as shown in <FigRef figs="15.3">Figure 15.3</FigRef>.

</template>
<template #vi>

Tiêu điểm cần đặt vào việc xử lý cargo: giao cargo đúng theo yêu cầu khách hàng. Trích các class can dự trực tiếp nhất vào các hoạt động này cho ra một SEGREGATED CORE trong một package mới tên Delivery, như thể hiện trong <FigRef figs="15.3">Hình 15.3</FigRef>.

</template>
</Parallel>

<Parallel>
<template #en>

For the most part, classes have just moved into the new package, but there have been a few changes to the model itself.

</template>
<template #vi>

Phần lớn, các class chỉ vừa chuyển sang package mới, nhưng đã có vài thay đổi trên chính model.

</template>
</Parallel>

<Parallel>
<template #en>

First, the Customer Agreement now constrains the Handling Step. This is typical of the insights that tend to arise as the team segregates the CORE. As attention is focused on effective, correct delivery, it becomes clear that the delivery constraints in the Customer Agreement are fundamental and should be explicit in the model.

</template>
<template #vi>

Thứ nhất, Customer Agreement giờ đây ràng buộc Handling Step. Đây là kiểu nhận định thường nảy sinh khi nhóm tách CORE. Khi sự chú ý dồn vào việc giao hàng hiệu quả và đúng, nó trở nên sáng rõ rằng các ràng buộc giao hàng trong Customer Agreement là nền tảng và nên tường minh trong model.

</template>
</Parallel>

<figure id="fig-15-4" data-figs="15.4">
  <img src="/figs/ch15/fig-15-4.png" alt="Fig. 15.4" />
  <figcaption><strong>Fig. 15.4</strong> Meaningful MODULES for non-CORE subdomains follow after the SEGREGATED CORE is complete.<br><strong>Hình 15.4</strong> Các MODULE có nghĩa cho các subdomain không thuộc CORE đến sau khi SEGREGATED CORE hoàn tất.</figcaption>
</figure>

<Parallel>
<template #en>

The other change is more pragmatic. In the refactored model, the Customer Agreement is attached directly to the Cargo, rather than requiring a navigation through the Customer. (It will have to be attached when the Cargo is booked, just as the Customer is.) At actual delivery time, the Customer is not as relevant to operations as the agreement itself. In the other model, the correct Customer had to be found, according to the role it played in the shipment, and then queried for its Customer Agreement. This interaction would clog up every story you set out to tell about the model. The new association makes the most important scenarios as simple and direct as possible. Now it becomes easy to pull the Customer out of the CORE altogether.

</template>
<template #vi>

Thay đổi kia thực dụng hơn. Trong model đã tái cấu trúc, Customer Agreement gắn trực tiếp với Cargo, thay vì phải đi qua một bước điều hướng Customer. (Nó sẽ phải được gắn khi Cargo được đặt, y hệt như Customer.) Tại thời điểm giao thật, Customer không liên quan tới vận hành bằng chính agreement. Trong model kia, đúng Customer phải được tìm ra, theo vai nó đóng trong lô hàng, rồi mới hỏi Customer Agreement của nó. Tương tác này sẽ làm nghẽn mọi câu chuyện bạn định kể về model. Association mới làm các kịch bản quan trọng nhất đơn giản và trực tiếp tới mức tối đa. Giờ việc kéo Customer ra khỏi CORE hẳn trở nên dễ.

</template>
</Parallel>

<Parallel>
<template #en>

And what about pulling Customer out, anyway? The focus is on fulfilling the Customer's requirements, so at first Customer seems to belong in the CORE. Yet the interactions during delivery do not usually need to involve the Customer class now that the Customer Agreement is available directly. And the basic model of a Customer is pretty generic.

</template>
<template #vi>

Còn việc kéo Customer ra thì thế nào? Tiêu điểm là đáp ứng yêu cầu của Customer, nên thoạt nhìn Customer có vẻ thuộc CORE. Thế nhưng các tương tác trong lúc giao hàng giờ thường không cần tới class Customer, vì Customer Agreement đã có sẵn trực tiếp. Và model cơ bản của một Customer khá generic.

</template>
</Parallel>

<Parallel>
<template #en>

A strong argument could be made for Leg to remain in the CORE. I tend to be minimalist in the CORE, and the Leg has tighter cohesion with Transport Schedule, Routing Service, and Location, none of which needed to be in the CORE. But if a lot of the stories I wanted to tell about this model involved Legs, I'd move it into the Delivery package and suffer the awkwardness of its separation from those other classes.

</template>
<template #vi>

Có thể lập luận khá mạnh để Leg ở lại CORE. Tôi có xu hướng tối giản trong CORE, và Leg gắn kết chặt hơn với Transport Schedule, Routing Service, và Location — những thứ nào cũng không cần nằm trong CORE. Nhưng nếu nhiều câu chuyện tôi muốn kể về model liên quan tới Leg, tôi sẽ chuyển nó vào package Delivery và chịu sự lóng tay khi tách nó khỏi các class kia.

</template>
</Parallel>

<Parallel>
<template #en>

In this example, all the class definitions are the same as before, but often distillation requires refactoring the classes themselves to separate the generic and domain-specific responsibilities, which can then be segregated.

</template>
<template #vi>

Trong ví dụ này, mọi định nghĩa class đều như trước, nhưng thường thì chưng cất đòi hỏi tái cấu trúc chính các class để tách riêng trách nhiệm generic và trách nhiệm riêng của domain, khi đó mới tách riêng được.

</template>
</Parallel>

<Parallel>
<template #en>

Now that we have a SEGREGATED CORE, the refactoring is complete. But the Shipping package we are left with is just "everything left over after we pulled out the CORE." We can follow up with other refactorings to get more communicative packaging, as shown in <FigRef figs="15.4">Figure 15.4</FigRef>.

</template>
<template #vi>

Giờ đây ta đã có SEGREGATED CORE, phần tái cấu trúc hoàn tất. Nhưng package Shipping còn lại chỉ là "mọi thứ còn sót sau khi ta kéo CORE ra". Ta có thể theo sát bằng các lần tái cấu trúc khác để có đóng gói dễ trao đổi hơn, như thể hiện trong <FigRef figs="15.4">Hình 15.4</FigRef>.

</template>
</Parallel>

<Parallel>
<template #en>

It might take several refactorings to get to this point; it doesn't have to be done all at once. Here, we've ended up with one SEGREGATED CORE package, one GENERIC SUBDOMAIN, and two domainspecific packages in supporting roles. Deeper insight might eventually produce a GENERIC SUBDOMAIN for Customer, or it might end up more specialized for shipping.

</template>
<template #vi>

Có thể mất vài lần tái cấu trúc mới tới được điểm này; không phải làm một lần cho hết. Ở đây ta kết thúc với một package SEGREGATED CORE, một GENERIC SUBDOMAIN, và hai package chuyên biệt cho domain đóng vai hỗ trợ. Hiểu biết sâu hơn có khi cuối cùng cho ra một GENERIC SUBDOMAIN cho Customer, hoặc Customer có thể trở nên chuyên biệt hơn cho vận tải.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch15/misc-083.png" alt="illustration" />

<Parallel>
<template #en>

Recognizing useful, meaningful MODULES is a modeling activity (as discussed in Chapter 5). Developers and domain experts collaborate in strategic distillation as part of the knowledge crunching process.

</template>
<template #vi>

Nhận diện các MODULE hữu ích, có nghĩa là một hoạt động mô hình hóa (như đã bàn ở Chương 5). Developer và chuyên gia domain cộng tác trong chưng cất chiến lược như một phần của quá trình chắt lọc tri thức.

</template>
</Parallel>

