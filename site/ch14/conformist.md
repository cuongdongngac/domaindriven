---
title: "CONFORMIST"
description: "Conformist — lấy theo mô hình khác"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đôi đội phát triển khách hàng/nhà cung cấp</span><span class=\"nav-en\">CUSTOMER/SUPPLIER DEVELOPMENT TEAMS</span></span>"
  link: "/ch14/customer-supplier-development-teams"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Anticorruption Layer — lớp chống ăn mòn</span><span class=\"nav-en\">ANTICORRUPTION LAYER</span></span>"
  link: "/ch14/anticorruption-layer"
---

<BiHeading anchor="conformist" en="CONFORMIST" vi="Conformist — lấy theo mô hình khác" />

<img class="fig-inline" src="/figs/ch14/misc-070.png" alt="illustration" />

<Parallel>
<template #en>

When two teams with an upstream/downstream relationship are not effectively being directed from the same source, a cooperative pattern such as CUSTOMER/SUPPLIER TEAMS is not going to work. Naively trying to apply it will get the downstream team into trouble. This can be the case in a large company in which the two teams are far apart in the management hierarchy or where the shared supervisor is indifferent to the relationship of the two teams. It also arises between teams in different companies when the customer's business is not individually important to the supplier. Perhaps the supplier has many small customers, or perhaps the supplier is changing market direction and no longer values the old customers. The supplier may just be poorly run. It may have gone out of business. Whatever the reason, the reality is that the downstream is on its own.

</template>
<template #vi>

Khi hai nhóm có mối quan hệ thượng nguồn/hạ nguồn không được chỉ đạo hiệu quả từ cùng một nguồn, một mẫu hợp tác như CUSTOMER/SUPPLIER TEAMS sẽ không hoạt động. Cố gắng áp dụng nó một cách ngây thơ sẽ đưa nhóm hạ nguồn vào rắc rối. Điều này có thể xảy ra trong một công ty lớn trong đó hai nhóm cách xa nhau trong hệ thống phân cấp quản lý hoặc khi người giám sát chung thờ ơ với mối quan hệ của hai nhóm. Nó cũng phát sinh giữa các nhóm ở các công ty khác nhau khi hoạt động kinh doanh của khách hàng không quan trọng riêng lẻ với nhà cung cấp. Có lẽ nhà cung cấp có nhiều khách hàng nhỏ, hoặc có lẽ nhà cung cấp đang thay đổi hướng thị trường và không còn coi trọng khách hàng cũ nữa. Nhà cung cấp có thể chỉ quản lý kém. Họ có thể đã ngừng kinh doanh. Dù lý do là gì, thực tế là hạ nguồn đang tự xoay sở.

</template>
</Parallel>

<Parallel>
<template #en>

When two development teams have an upstream/downstream relationship in which the upstream has no motivation to provide for the downstream team's needs, the downstream team is helpless. Altruism may motivate upstream developers to make promises, but they are unlikely to be fulfilled. Belief in those good intentions leads

</template>
<template #vi>

Khi hai nhóm phát triển có mối quan hệ thượng nguồn/hạ nguồn trong đó thượng nguồn không có động lực để đáp ứng nhu cầu của nhóm hạ nguồn, nhóm hạ nguồn bất lực. Lòng vị tha có thể thúc đẩy các lập trình viên thượng nguồn đưa ra những lời hứa, nhưng chúng không có khả năng được thực hiện. Tin vào những ý định tốt đó dẫn

</template>
</Parallel>

<BiHeading anchor="conformist-s1" en="Following Isn't Always Bad" vi="Đi theo không phải lúc nào cũng tệ" />

<Parallel>
<template #en>

When using an off-theshelf component that has a large interface, you should typically CONFORM to the model implicit in that component. Because the component and the application are clearly different BOUNDED CONTEXTS, based on team organization and control, adapters may be needed for minor format changes, but the model should be equivalent. Otherwise, you should question the value of having the component. If it is good enough to give you value, there is probably knowledge crunched into its design. Within its narrow sphere, it may well be much more advanced than your own understanding. Your model presumably extends beyond the scope of this component, and your own concepts will evolve for those other parts. But where they connect, your model is a CONFORMIST, following the lead of the component's model. In effect, you could be dragged into a better design.

</template>
<template #vi>

Khi sử dụng một component đóng hộp có giao diện lớn, bạn thường nên TUÂN THEO model ẩn trong component đó. Vì component và ứng dụng rõ ràng là các BOUNDED CONTEXT khác nhau, dựa trên tổ chức nhóm và kiểm soát, các adapter có thể cần thiết cho các thay đổi định dạng nhỏ, nhưng model nên tương đương. Nếu không, bạn nên đặt câu hỏi về giá trị của việc có component đó. Nếu nó đủ tốt để mang lại giá trị, có lẽ có kiến thức được nghiền nát vào thiết kế của nó. Trong lĩnh vực hẹp của mình, nó có thể tiên tiến hơn nhiều so với sự hiểu biết của bạn. Model của bạn có lẽ mở rộng ra ngoài phạm vi của component này, và các khái niệm của bạn sẽ phát triển cho các phần khác đó. Nhưng nơi chúng kết nối, model của bạn là CONFORMIST, theo dẫn dắt của model component. Thực ra, bạn có thể bị kéo vào một thiết kế tốt hơn.

</template>
</Parallel>

<Parallel>
<template #en>

When your interface with a component is small, sharing a unified model is less essential, and translation is a viable option. But when the interface is large and integration is more significant, it usually makes sense to follow the leader.

</template>
<template #vi>

Khi giao diện của bạn với một component nhỏ, việc chia sẻ một model thống nhất ít thiết yếu hơn, và dịch thuật là một lựa chọn khả thi. Nhưng khi giao diện lớn và tích hợp quan trọng hơn, thường hợp lý hơn khi đi theo dẫn dắt.

</template>
</Parallel>

<Parallel>
<template #en>

the downstream team to make plans based on features that will never be available. The downstream project will be delayed until the team ultimately learns to live with what it is given. An interface tailored to the needs of the downstream team is not in the cards.

</template>
<template #vi>

nhóm hạ nguồn lập kế hoạch dựa trên các tính năng sẽ không bao giờ có sẵn. Dự án hạ nguồn sẽ bị trì hoãn cho đến khi nhóm cuối cùng học cách sống với những gì được cung cấp. Một giao diện được điều chỉnh theo nhu cầu của nhóm hạ nguồn không có trong bài toán.

</template>
</Parallel>

<Parallel>
<template #en>

In this situation, there are three possible paths. One is to abandon use of the upstream altogether. This option should be evaluated realistically, making no assumptions that the upstream will accommodate downstream needs. Sometimes we overestimate the value or underestimate the cost of such a dependency. If the downstream team decides to cut the strings, they are going their SEPARATE WAYS (see the pattern description later in this chapter).

</template>
<template #vi>

Trong tình huống này, có ba con đường có thể. Một là từ bỏ hoàn toàn việc sử dụng thượng nguồn. Lựa chọn này nên được đánh giá một cách thực tế, không có giả định rằng thượng nguồn sẽ đáp ứng nhu cầu hạ nguồn. Đôi khi chúng ta đánh giá quá cao giá trị hoặc đánh giá thấp chi phí của sự phụ thuộc như vậy. Nếu nhóm hạ nguồn quyết định cắt đứt mối liên hệ, họ đang đi theo SEPARATE WAYS (xem mô tả mẫu ở phần sau trong chương này).

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes the value of using the upstream software is so great that the dependency has to be maintained (or a political decision has been made that the team cannot change). In this case, two paths remain open; the choice depends on the quality and style of the upstream design. If the design is very difficult to work with, perhaps for lack of encapsulation, awkward abstractions, or modeling in a paradigm the team cannot use, then the downstream team will still need to develop its own model. They will have to take full responsibility for a translation layer that is likely to be complex. (See ANTICORRUPTION LAYER, later in this chapter.).

</template>
<template #vi>

Đôi khi giá trị của việc sử dụng phần mềm thượng nguồn quá lớn đến mức phụ thuộc phải được duy trì (hoặc đã có quyết định chính trị rằng nhóm không thể thay đổi). Trong trường hợp này, còn hai con đường mở; sự lựa chọn phụ thuộc vào chất lượng và phong cách của thiết kế thượng nguồn. Nếu thiết kế rất khó làm việc, có lẽ do thiếu đóng gói, các trừu tượng vụng về, hoặc modeling trong một mô hình mà nhóm không thể sử dụng, thì nhóm hạ nguồn vẫn cần phát triển model riêng của họ. Họ sẽ phải chịu toàn bộ trách nhiệm cho một lớp dịch thuật có khả năng phức tạp. (Xem ANTICORRUPTION LAYER, ở phần sau trong chương này.)

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, if the quality is not so bad, and the style is reasonably compatible, then it may be best to give up on an independent model altogether. This is the circumstance that calls for a CONFORMIST.

</template>
<template #vi>

Mặt khác, nếu chất lượng không tệ đến vậy, và phong cách tương đối tương thích, thì có thể tốt nhất là từ bỏ hoàn toàn model độc lập. Đây là hoàn cảnh đòi hỏi một CONFORMIST.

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

Eliminate the complexity of translation between BOUNDED CONTEXTS by slavishly adhering to the model of the upstream team. Although this cramps the style of the downstream designers and probably does not yield the ideal model for the application, choosing CONFORMITY enormously simplifies integration. Also, you will share a UBIQUITOUS LANGUAGE with your supplier team. The supplier is in the driver's seat, so it is good to make communication easy for them. Altruism may be sufficient to get them to share information with you.

</template>
<template #vi>

Loại bỏ sự phức tạp của việc dịch thuật giữa các BOUNDED CONTEXT bằng cách tuân thủ theo model của nhóm thượng nguồn một cách triệt để. Mặc dù điều này hạn chế phong cách của các nhà thiết kế hạ nguồn và có lẽ không mang lại model lý tưởng cho ứng dụng, nhưng việc chọn CONFORMITY đơn giản hóa đáng kể việc tích hợp. Ngoài ra, bạn sẽ chia sẻ NGÔN NGỮ CHUNG với nhóm nhà cung cấp. Nhà cung cấp đang ở ghế lái, vì vậy tốt khi làm cho giao tiếp dễ dàng cho họ. Lòng vị tha có thể đủ để khiến họ chia sẻ thông tin với bạn.

</template>
</Parallel>

<Parallel>
<template #en>

This decision deepens your dependency on the upstream and limits your application to the capabilities of the upstream modelplus purely additive enhancements. It is very unappealing emotionally, which is why we choose it less often than we probably should.

</template>
<template #vi>

Quyết định này làm sâu sắc thêm sự phụ thuộc của bạn vào thượng nguồn và giới hạn ứng dụng của bạn vào các khả năng của model thượng nguồn cộng với các cải tiến thuần chỉ bổ sung. Điều này rất không hấp dẫn về mặt cảm xúc, đó là lý do tại sao chúng ta chọn nó ít thường xuyên hơn chúng ta có lẽ nên làm.

</template>
</Parallel>

<Parallel>
<template #en>

If these trade-offs are not acceptable, but the upstream dependency is indispensable, the second option still remains: Insulate yourself as much as possible by creating an ANTICORRUPTION LAYER, an aggressive approach to implementing a translation map that will be discussed later.

</template>
<template #vi>

Nếu những sự đánh đổi này không thể chấp nhận được, nhưng sự phụ thuộc thượng nguồn là không thể thiếu, thì lựa chọn thứ hai vẫn còn: Cách ly bản thân càng nhiều càng tốt bằng cách tạo ra một ANTICORRUPTION LAYER, một cách tiếp cận tích cực để triển khai một bản đồ dịch thuật sẽ được thảo luận sau.

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

Khối này không thể giải mã được trong bản transcript gốc.

</template>
</Parallel>

<Parallel>
<template #en>

CONFORMIST resembles SHARED KERNEL in that both have an overlapping area where the model is the same, areas where your model has been extended by addition, and areas where the other model does not affect you. The difference between the patterns is in the decision-making and development processes. Where the SHARED KERNEL is a collaboration between two teams that coordinate tightly, CONFORMIST deals with integration with a team that is not interested in collaboration.

</template>
<template #vi>

CONFORMIST giống SHARED KERNEL ở chỗ cả hai đều có vùng chồng lấp nơi model giống nhau, các vùng mô hình của bạn đã được mở rộng bằng cách bổ sung, và các vùng mà model kia không ảnh hưởng đến bạn. Sự khác biệt giữa các mẫu là trong các quy trình ra quyết định và phát triển. Trong khi SHARED KERNEL là sự hợp tác giữa hai nhóm phối hợp chặt chẽ, CONFORMIST giải quyết việc tích hợp với một nhóm không quan tâm đến hợp tác.

</template>
</Parallel>

<Parallel>
<template #en>

We've been proceeding down a spectrum of cooperation in the integration between BOUNDED CONTEXTS, from highly cooperative SHARED KERNELS or CUSTOMER/SUPPLIER DEVELOPER TEAMS to the one-sidedness of the CONFORMIST. Now we'll take the final step to an even more pessimistic view of the relationship, assuming neither cooperation nor a usable design on the other side . . . .

</template>
<template #vi>

Chúng ta đã đi theo một phổ hợp tác trong tích hợp giữa các BOUNDED CONTEXT, từ SHARED KERNEL hay CUSTOMER/SUPPLIER DEVELOPER TEAMS hợp tác cao đến sự một chiều của CONFORMIST. Bây giờ chúng ta sẽ đi bước cuối cùng đến một cái nhìn thậm chí bi quan hơn về mối quan hệ, giả định cả sự thiếu hợp tác lẫn thiết kế không sử dụng được ở phía bên kia...

</template>
</Parallel>

