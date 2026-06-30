class User < ApplicationRecord
  devise :magic_link_authenticatable
end
