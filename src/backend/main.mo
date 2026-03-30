import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Enquiry = {
    name : Text;
    mobile : Text;
    address : Text;
    timestamp : Time.Time;
  };

  module Enquiry {
    public func compare(enquiry1 : Enquiry, enquiry2 : Enquiry) : Order.Order {
      Int.compare(enquiry1.timestamp, enquiry2.timestamp);
    };
  };

  let enquiries = Map.empty<Text, Enquiry>();

  public shared ({ caller }) func submitEnquiry(name : Text, mobile : Text, address : Text, timestamp : Time.Time) : async () {
    let enquiry : Enquiry = {
      name;
      mobile;
      address;
      timestamp;
    };
    enquiries.add(mobile, enquiry);
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.values().toArray().sort(); // implicitly uses Enquiry.compare
  };

  public query ({ caller }) func getEnquiry(mobile : Text) : async Enquiry {
    switch (enquiries.get(mobile)) {
      case (null) { Runtime.trap("Enquiry not found") };
      case (?enquiry) { enquiry };
    };
  };
};
